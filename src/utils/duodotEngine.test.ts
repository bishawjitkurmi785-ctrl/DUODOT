import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_BUSINESS_PROFILE, INITIAL_CAMPAIGNS } from '../data/seedData';
import {
  calculateTotalBudget,
  detectLocationFromText,
  detectPlatformsFromText,
  filterCampaigns,
  generateAssistantReply,
  parseBudgetFromText,
  transitionCampaignStatus,
} from './duodotEngine';

test('parseBudgetFromText extracts INR amounts and falls back cleanly', () => {
  assert.equal(parseBudgetFromText('Target young customers with ₹500 per day', 400), 500);
  assert.equal(parseBudgetFromText('Budget is Rs 1200 daily in Mumbai', 400), 1200);
  assert.equal(parseBudgetFromText('No budget mentioned here', 450), 450);
});

test('calculateTotalBudget multiplies daily budget and duration safely', () => {
  assert.equal(calculateTotalBudget(500, 14), 7000);
  assert.equal(calculateTotalBudget(650, 21), 13650);
});

test('detectPlatformsFromText and detectLocationFromText identify user intent', () => {
  assert.deepEqual(detectPlatformsFromText('Create an Instagram and Google search ad'), [
    'Instagram',
    'Google Ads',
  ]);
  assert.equal(detectLocationFromText('Promote my sneakers in Mumbai', 'Bengaluru'), 'Mumbai');
  assert.equal(detectLocationFromText('Promote my sneakers locally', 'Bengaluru'), 'Bengaluru');
});

test('transitionCampaignStatus enforces explicit approval before resuming/activating', () => {
  const pending = INITIAL_CAMPAIGNS[0]; // Pending Approval
  assert.equal(pending.status, 'Pending Approval');
  assert.equal(pending.approvalRequired, true);

  // Attempting to resume without approving does not activate it
  const blockedResume = transitionCampaignStatus(pending, 'resume');
  assert.equal(blockedResume.status, 'Pending Approval');

  // Approving unlocks Approved status
  const approved = transitionCampaignStatus(pending, 'approve', 'Today');
  assert.equal(approved.status, 'Approved');
  assert.equal(approved.approvalRequired, false);
  assert.equal(approved.approvedAt, 'Today');

  // Approved campaign can then transition to Active and Paused
  const active = transitionCampaignStatus(approved, 'resume');
  assert.equal(active.status, 'Active');
  const paused = transitionCampaignStatus(active, 'pause');
  assert.equal(paused.status, 'Paused');
});

test('filterCampaigns filters accurately by status, platform, and search term', () => {
  const onlyInstagramActive = filterCampaigns(INITIAL_CAMPAIGNS, {
    status: 'Active',
    platform: 'Instagram',
    search: '',
  });
  assert.equal(onlyInstagramActive.length, 1);
  assert.equal(onlyInstagramActive[0].id, 'cmp-white-sneakers');

  const searchLinen = filterCampaigns(INITIAL_CAMPAIGNS, {
    status: 'All',
    platform: 'All',
    search: 'linen',
  });
  assert.ok(searchLinen.some((c) => c.id === 'cmp-summer-linen'));
});

test('generateAssistantReply creates a Campaign Proposal requiring explicit approval', () => {
  const result = generateAssistantReply(
    'Create an Instagram campaign for my new summer collection in Mumbai for ₹800 per day',
    [],
    {
      business: INITIAL_BUSINESS_PROFILE,
      campaigns: INITIAL_CAMPAIGNS,
    }
  );
  assert.ok(result.newCampaignProposal);
  assert.equal(result.newCampaignProposal?.status, 'Pending Approval');
  assert.equal(result.newCampaignProposal?.approvalRequired, true);
  assert.equal(result.newCampaignProposal?.dailyBudget, 800);
  assert.equal(result.newCampaignProposal?.targetLocation, 'Mumbai');
  assert.equal(result.newCampaignProposal?.platform, 'Instagram');
  assert.ok(result.assistantMessage.blocks?.some((b) => b.type === 'ad_creative'));
});

test('generateAssistantReply handles weakness, audience, and analysis queries', () => {
  const weakness = generateAssistantReply('Find my advertising weaknesses', [], {
    business: INITIAL_BUSINESS_PROFILE,
    campaigns: INITIAL_CAMPAIGNS,
  });
  assert.equal(weakness.newCampaignProposal, undefined);
  assert.ok(weakness.assistantMessage.blocks?.some((b) => b.type === 'weakness_detection'));

  const audience = generateAssistantReply('Understand my audience engagement', [], {
    business: INITIAL_BUSINESS_PROFILE,
    campaigns: INITIAL_CAMPAIGNS,
  });
  assert.ok(audience.assistantMessage.blocks?.some((b) => b.type === 'audience_snapshot'));
});

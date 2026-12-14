import test from "node:test";
import assert from "node:assert/strict";
import { CONFIG } from "../config.js";
import { isAllowlistedUser, memberCanUseBot } from "../lib/permissions.js";

const ADMIN_USER_ID = "1564482254166687828";

function interaction({ userId, administrator = false, roleIds = [] }) {
  return {
    guildId: "guild-1",
    user: { id: userId },
    member: { id: userId, roles: roleIds },
    memberPermissions: { has: () => administrator },
    guild: { roles: { cache: new Map() } },
  };
}

test("default allowlist includes the bot admin user", () => {
  assert.ok(CONFIG.ALLOWED_USER_IDS.includes(ADMIN_USER_ID));
  assert.equal(isAllowlistedUser({ user: { id: ADMIN_USER_ID } }), true);
});

test("allowlisted user can use the bot without a staff role", () => {
  assert.equal(memberCanUseBot(interaction({ userId: ADMIN_USER_ID })), true);
});

test("other members still need a staff role or Administrator", () => {
  assert.equal(memberCanUseBot(interaction({ userId: "999" })), false);
  assert.equal(
    memberCanUseBot(interaction({ userId: "999", administrator: true })),
    true
  );
});

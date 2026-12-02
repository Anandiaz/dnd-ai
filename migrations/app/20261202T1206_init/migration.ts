#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/71c3cccf5e69cd3dd2608dfc0db21e49bbb43f223f8657f707f2c1a778e10061/contract';
import endContract from '../../snapshots/71c3cccf5e69cd3dd2608dfc0db21e49bbb43f223f8657f707f2c1a778e10061/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'BattleMap',
        columns: [
          col('backgroundImageUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('bgOpacity', 'float8', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('height', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tilesJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('width', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Campaign',
        columns: [
          col('actionQueueJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('customRulesText', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isLocked', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('maxPlayers', 'int4', {
            notNull: true,
            default: lit(4),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('phase', 'text', {
            notNull: true,
            default: lit('LOBBY'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('rollingSummary', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('roomCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('stateVersion', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('storyArcJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'CampaignLoreChunk',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('keywords', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'CampaignLoreChunk_keywords_elem_not_null_f10c6f3f',
            sql`array_position("keywords", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'CombatState',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('combatantsJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('roundNumber', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('turnIndex', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'MessageLog',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('senderName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('senderType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('seq', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PlayerCharacter',
        columns: [
          col('attacksJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('deathSavesJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('inventoryJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('isHost', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('playerName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('playerToken', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('skillsJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('spellSlotsJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('statsJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('tokenX', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('tokenY', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BattleMap',
        constraint: 'BattleMap_campaignId_key',
        columns: ['campaignId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Campaign',
        constraint: 'Campaign_roomCode_key',
        columns: ['roomCode'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'CombatState',
        constraint: 'CombatState_campaignId_key',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CampaignLoreChunk',
        index: 'CampaignLoreChunk_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'MessageLog',
        index: 'MessageLog_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'MessageLog',
        index: 'MessageLog_campaignId_seq_idx_033ca9a0',
        columns: ['campaignId', 'seq'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlayerCharacter',
        index: 'PlayerCharacter_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BattleMap',
        foreignKey: {
          name: 'BattleMap_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'Campaign', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'CampaignLoreChunk',
        foreignKey: {
          name: 'CampaignLoreChunk_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'Campaign', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'CombatState',
        foreignKey: {
          name: 'CombatState_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'Campaign', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'MessageLog',
        foreignKey: {
          name: 'MessageLog_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'Campaign', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PlayerCharacter',
        foreignKey: {
          name: 'PlayerCharacter_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'Campaign', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

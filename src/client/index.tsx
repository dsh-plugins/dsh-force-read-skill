/**
 * 客户端入口：注册“按模式设置必读 SKILL”管理面板。
 *
 * 只做注册，不挂载任何全局 DOM；`ctx.effect` 保证插件卸载或热重载时回收注册。
 *
 * @module dsh-force-read-skill/client
 */
import type * as React from 'react';
import { mountPluginConfig, type ConfigPanelProps } from '@dsh-plugin/dsh-config-api/client';
import { ModeRulesPanel, type ModeRulesPanelProps } from './ModeRulesPanel.js';

export const name = '@dsh-plugin/dsh-force-read-skill';
export const inject = ['slots'];

type ClientContext = Parameters<typeof mountPluginConfig>[0];

export function apply(ctx: ClientContext): void {
  mountPluginConfig(ctx, {
    id: 'dsh-force-read-skill',
    packageName: name,
    panels: [{
      id: 'mode-rules',
      component: ModeRulesPanel as React.ComponentType<ConfigPanelProps>,
    }],
  });
}

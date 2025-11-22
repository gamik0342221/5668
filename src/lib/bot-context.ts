// Контекст бота с расширениями
import type { Context as GrammyContext, SessionFlavor } from 'grammy';
import type { ConversationFlavor } from '@grammyjs/conversations';
import type { HydrateFlavor } from '@grammyjs/hydrate';
import type { User } from './types';

export interface SessionData {
  user?: User;
  tempData?: {
    [key: string]: any;
  };
}

export type Context = GrammyContext &
  SessionFlavor<SessionData> &
  ConversationFlavor &
  HydrateFlavor<GrammyContext>;

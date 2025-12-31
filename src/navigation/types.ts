import type { Paths } from './paths';
import type { StackScreenProps } from '@react-navigation/stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type RootScreenProps<
  S extends keyof RootStackParamList = keyof RootStackParamList,
> = StackScreenProps<RootStackParamList, S>;

export type TabScreenProps<
  S extends keyof MainTabParamList = keyof MainTabParamList,
> = BottomTabScreenProps<MainTabParamList, S>;

export type RootStackParamList = {
  [Paths.Landing]: undefined;
  [Paths.Login]: undefined;
  [Paths.SignUp]: undefined;
  MainTabs: undefined;
  [Paths.Home]: undefined;
  [Paths.Games]: undefined;
  [Paths.Leaderboard]: undefined;
  [Paths.Profile]: undefined;
};

export type MainTabParamList = {
  [Paths.Feed]: undefined;
  [Paths.Voice]: undefined;
  [Paths.Play]: undefined;
  [Paths.Me]: undefined;
};


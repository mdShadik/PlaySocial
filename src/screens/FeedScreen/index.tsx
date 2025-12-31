import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Search, MessageCircle, Heart, Share2 } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useResponsive } from '../../hooks/useResponsive';
import { rSpacing, rFontSize, rValue } from '../../utils/responsive';
import type { TabScreenProps } from '../../navigation/types';
import { Paths } from '../../navigation/paths';

export const FeedScreen: React.FC<TabScreenProps<Paths.Feed>> = () => {
  const { theme } = useTheme();
  const deviceInfo = useResponsive();

  const styles = createStyles(theme, deviceInfo);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SocioPlay</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Search 
              size={rValue(20, 24, 28, deviceInfo.deviceType)} 
              color={theme.colors.text} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MessageCircle 
              size={rValue(20, 24, 28, deviceInfo.deviceType)} 
              color={theme.colors.text} 
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Feed Content */}
      <ScrollView 
        style={styles.feedContent}
        contentContainerStyle={styles.feedContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.feedItem}>
          <View style={styles.feedItemHeader}>
            <View style={styles.avatar} />
            <View style={styles.feedItemInfo}>
              <Text style={styles.feedItemName}>User Name</Text>
              <Text style={styles.feedItemTime}>2h ago</Text>
            </View>
          </View>
          <Text style={styles.feedItemText}>
            Welcome to SocioPlay! Start playing games and earning coins. Share your achievements with the community!
          </Text>
          <View style={styles.feedItemActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Heart 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>12</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <MessageCircle 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>5</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Share2 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.feedItem}>
          <View style={styles.feedItemHeader}>
            <View style={styles.avatar} />
            <View style={styles.feedItemInfo}>
              <Text style={styles.feedItemName}>Game Master</Text>
              <Text style={styles.feedItemTime}>5h ago</Text>
            </View>
          </View>
          <Text style={styles.feedItemText}>
            Just completed the daily challenge! 🎮 Earned 50 coins. Can you beat my score?
          </Text>
          <View style={styles.feedItemActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Heart 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>28</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <MessageCircle 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>8</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Share2 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.feedItem}>
          <View style={styles.feedItemHeader}>
            <View style={styles.avatar} />
            <View style={styles.feedItemInfo}>
              <Text style={styles.feedItemName}>Top Player</Text>
              <Text style={styles.feedItemTime}>1d ago</Text>
            </View>
          </View>
          <Text style={styles.feedItemText}>
            New game released! Check it out and let me know what you think. The graphics are amazing! 🚀
          </Text>
          <View style={styles.feedItemActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Heart 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>45</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <MessageCircle 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>15</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Share2 
                size={rValue(18, 20, 22, deviceInfo.deviceType)} 
                color={theme.colors.textSecondary} 
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const createStyles = (theme: any, deviceInfo: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: rSpacing(16, 24, 32, deviceInfo.deviceType),
    paddingVertical: rSpacing(12, 16, 20, deviceInfo.deviceType),
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: rFontSize(20, 24, 28, deviceInfo.deviceType),
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: rSpacing(12, 16, 20, deviceInfo.deviceType),
  },
  iconButton: {
    padding: rSpacing(8, 10, 12, deviceInfo.deviceType),
  },
  feedContent: {
    flex: 1,
  },
  feedContentContainer: {
    padding: rSpacing(16, 20, 24, deviceInfo.deviceType),
  },
  feedItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: rValue(12, 16, 20, deviceInfo.deviceType),
    padding: rSpacing(16, 20, 24, deviceInfo.deviceType),
    marginBottom: rSpacing(16, 20, 24, deviceInfo.deviceType),
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  feedItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: rSpacing(12, 16, 20, deviceInfo.deviceType),
  },
  avatar: {
    width: rValue(40, 50, 60, deviceInfo.deviceType),
    height: rValue(40, 50, 60, deviceInfo.deviceType),
    borderRadius: rValue(20, 25, 30, deviceInfo.deviceType),
    backgroundColor: theme.colors.primary,
    marginRight: rSpacing(12, 16, 20, deviceInfo.deviceType),
  },
  feedItemInfo: {
    flex: 1,
  },
  feedItemName: {
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: rSpacing(2, 4, 6, deviceInfo.deviceType),
  },
  feedItemTime: {
    fontSize: rFontSize(12, 14, 16, deviceInfo.deviceType),
    color: theme.colors.textSecondary,
  },
  feedItemText: {
    fontSize: rFontSize(14, 16, 18, deviceInfo.deviceType),
    color: theme.colors.text,
    lineHeight: rFontSize(20, 24, 28, deviceInfo.deviceType),
    marginBottom: rSpacing(12, 16, 20, deviceInfo.deviceType),
  },
  feedItemActions: {
    flexDirection: 'row',
    gap: rSpacing(16, 20, 24, deviceInfo.deviceType),
    paddingTop: rSpacing(12, 16, 20, deviceInfo.deviceType),
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rSpacing(4, 6, 8, deviceInfo.deviceType),
    paddingVertical: rSpacing(4, 6, 8, deviceInfo.deviceType),
    paddingHorizontal: rSpacing(8, 12, 16, deviceInfo.deviceType),
  },
  actionIcon: {
    marginRight: rSpacing(2, 4, 6, deviceInfo.deviceType),
  },
  actionText: {
    fontSize: rFontSize(14, 16, 18, deviceInfo.deviceType),
    color: theme.colors.textSecondary,
  },
});


export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ad_views: {
        Row: {
          ad_duration: number
          completed: boolean
          earnings: number
          id: string
          user_id: string
          watched_at: string | null
        }
        ComputedFields: never
        Insert: {
          ad_duration: number
          completed?: boolean
          earnings: number
          id?: string
          user_id: string
          watched_at?: string | null
        }
        Update: {
          ad_duration?: number
          completed?: boolean
          earnings?: number
          id?: string
          user_id?: string
          watched_at?: string | null
        }
        Relationships: []
      }
      admin_auth_reports: {
        Row: {
          action: string
          created_at: string
          email: string | null
          id: string
          provider: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          created_at?: string
          email?: string | null
          id?: string
          provider: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          email?: string | null
          id?: string
          provider?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          user_id: string
        }
        ComputedFields: never
        Insert: {
          user_id: string
        }
        Update: {
          user_id?: string
        }
        Relationships: []
      }
      admob_config: {
        Row: {
          app_id: string
          banner_ad_unit_id: string | null
          id: string
          interstitial_ad_unit_id: string | null
          is_testing: boolean | null
          rewarded_ad_unit_id: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          app_id: string
          banner_ad_unit_id?: string | null
          id?: string
          interstitial_ad_unit_id?: string | null
          is_testing?: boolean | null
          rewarded_ad_unit_id: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          app_id?: string
          banner_ad_unit_id?: string | null
          id?: string
          interstitial_ad_unit_id?: string | null
          is_testing?: boolean | null
          rewarded_ad_unit_id?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      ai_bot_alerts: {
        Row: {
          action_taken: string
          ai_reasoning: string | null
          category: string
          created_at: string
          details: string
          id: string
          metadata: NonNullable<Json>
          severity: string
          status: string
          title: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_taken?: string
          ai_reasoning?: string | null
          category?: string
          created_at?: string
          details: string
          id?: string
          metadata?: NonNullable<Json>
          severity?: string
          status?: string
          title: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          action_taken?: string
          ai_reasoning?: string | null
          category?: string
          created_at?: string
          details?: string
          id?: string
          metadata?: NonNullable<Json>
          severity?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ai_bot_settings: {
        Row: {
          config_json: NonNullable<Json>
          created_at: string
          id: string
          is_enabled: boolean
          setting_key: string
          setting_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_json?: NonNullable<Json>
          created_at?: string
          id?: string
          is_enabled?: boolean
          setting_key: string
          setting_name: string
          updated_at?: string
        }
        Update: {
          config_json?: NonNullable<Json>
          created_at?: string
          id?: string
          is_enabled?: boolean
          setting_key?: string
          setting_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      daily_rewards: {
        Row: {
          created_at: string | null
          current_streak: number
          id: string
          last_claim_date: string | null
          total_claimed: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_streak?: number
          id?: string
          last_claim_date?: string | null
          total_claimed?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_streak?: number
          id?: string
          last_claim_date?: string | null
          total_claimed?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      device_registrations: {
        Row: {
          created_at: string
          device_id_hash: string
          id: string
          platform: string
          unlinked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id_hash: string
          id?: string
          platform?: string
          unlinked_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          device_id_hash?: string
          id?: string
          platform?: string
          unlinked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      gamification_config: {
        Row: {
          config_json: NonNullable<Json>
          feature_key: string
          feature_name: string
          id: string
          is_enabled: boolean | null
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          config_json?: NonNullable<Json>
          feature_key: string
          feature_name: string
          id?: string
          is_enabled?: boolean | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          config_json?: NonNullable<Json>
          feature_key?: string
          feature_name?: string
          id?: string
          is_enabled?: boolean | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      gift_card_products: {
        Row: {
          brand: string
          created_at: string
          denomination: number
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand: string
          created_at?: string
          denomination: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          price: number
          updated_at?: string
        }
        Update: {
          brand?: string
          created_at?: string
          denomination?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      gift_card_purchases: {
        Row: {
          amount_paid: number
          created_at: string
          email: string | null
          id: string
          processed_at: string | null
          product_id: string
          redemption_code: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid: number
          created_at?: string
          email?: string | null
          id?: string
          processed_at?: string | null
          product_id: string
          redemption_code?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount_paid?: number
          created_at?: string
          email?: string | null
          id?: string
          processed_at?: string | null
          product_id?: string
          redemption_code?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_card_purchases_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "gift_card_products"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_cards: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          is_redeemed: boolean
          redeemed_at: string | null
          redeemed_by: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_redeemed?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          value: number
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_redeemed?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          value?: number
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          created_at: string | null
          id: string
          last_prompt_at: string | null
          notifications_enabled: boolean | null
          prompt_count: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          last_prompt_at?: string | null
          notifications_enabled?: boolean | null
          prompt_count?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_prompt_at?: string | null
          notifications_enabled?: boolean | null
          prompt_count?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          message: string
          sent_by: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          sent_by?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          sent_by?: string | null
          title?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          endpoint: string
          id: string
          request_count: number
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          endpoint: string
          id?: string
          request_count?: number
          user_id: string
          window_start?: string
        }
        Update: {
          endpoint?: string
          id?: string
          request_count?: number
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      social_task_submissions: {
        Row: {
          admin_notes: string | null
          id: string
          platform: string
          reviewed_at: string | null
          reviewed_by: string | null
          reward_amount: number | null
          screenshot_url: string
          status: string | null
          submitted_at: string | null
          task_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          id?: string
          platform?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reward_amount?: number | null
          screenshot_url: string
          status?: string | null
          submitted_at?: string | null
          task_type: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          id?: string
          platform?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reward_amount?: number | null
          screenshot_url?: string
          status?: string | null
          submitted_at?: string | null
          task_type?: string
          user_id?: string
        }
        Relationships: []
      }
      spin_history: {
        Row: {
          device_fingerprint: string | null
          id: string
          ip_hash: string | null
          reward_amount: number
          spun_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          device_fingerprint?: string | null
          id?: string
          ip_hash?: string | null
          reward_amount: number
          spun_at?: string | null
          user_id: string
        }
        Update: {
          device_fingerprint?: string | null
          id?: string
          ip_hash?: string | null
          reward_amount?: number
          spun_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      survey_completions: {
        Row: {
          answers: Json | null
          completed_at: string
          id: string
          reward_coins: number
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          completed_at?: string
          id?: string
          reward_coins: number
          task_id: string
          user_id: string
        }
        Update: {
          answers?: Json | null
          completed_at?: string
          id?: string
          reward_coins?: number
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_completions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "survey_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_tasks: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          questions: NonNullable<Json>
          reward_coins: number
          task_type: string
          time_limit_seconds: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          questions?: NonNullable<Json>
          reward_coins?: number
          task_type?: string
          time_limit_seconds?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          questions?: NonNullable<Json>
          reward_coins?: number
          task_type?: string
          time_limit_seconds?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      task_progress: {
        Row: {
          id: string
          last_milestone_claimed: number | null
          tasks_completed: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_milestone_claimed?: number | null
          tasks_completed?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          last_milestone_claimed?: number | null
          tasks_completed?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          created_at: string | null
          description: string | null
          id: string
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          description?: string | null
          id?: string
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      user_badges: {
        Row: {
          badge_description: string | null
          badge_key: string
          badge_name: string
          earned_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_description?: string | null
          badge_key: string
          badge_name: string
          earned_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          badge_description?: string | null
          badge_key?: string
          badge_name?: string
          earned_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      user_bans: {
        Row: {
          banned_by: string
          created_at: string
          evidence: NonNullable<Json>
          id: string
          is_active: boolean
          lifted_at: string | null
          lifted_by: string | null
          reason: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banned_by?: string
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          is_active?: boolean
          lifted_at?: string | null
          lifted_by?: string | null
          reason: string
          updated_at?: string
          user_id: string
        }
        Update: {
          banned_by?: string
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          is_active?: boolean
          lifted_at?: string | null
          lifted_by?: string | null
          reason?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_notifications: {
        Row: {
          created_at: string | null
          id: string
          notification_id: string
          read: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          notification_id: string
          read?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          notification_id?: string
          read?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notifications_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profiles: {
        Row: {
          ads_watched: number
          avatar_url: string | null
          birthday: string | null
          created_at: string | null
          display_name: string | null
          id: string
          non_withdrawable_balance: number
          payment_status: string | null
          profile_completed: boolean | null
          referral_bonus_paid: boolean
          referral_code: string | null
          referrals_count: number
          referred_by: string | null
          total_earnings: number
          updated_at: string | null
          upi_id: string | null
          user_id: string
          username: string | null
          weekly_earnings: number
          withdrawable_balance: number
        }
        ComputedFields: never
        Insert: {
          ads_watched?: number
          avatar_url?: string | null
          birthday?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string
          non_withdrawable_balance?: number
          payment_status?: string | null
          profile_completed?: boolean | null
          referral_bonus_paid?: boolean
          referral_code?: string | null
          referrals_count?: number
          referred_by?: string | null
          total_earnings?: number
          updated_at?: string | null
          upi_id?: string | null
          user_id: string
          username?: string | null
          weekly_earnings?: number
          withdrawable_balance?: number
        }
        Update: {
          ads_watched?: number
          avatar_url?: string | null
          birthday?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string
          non_withdrawable_balance?: number
          payment_status?: string | null
          profile_completed?: boolean | null
          referral_bonus_paid?: boolean
          referral_code?: string | null
          referrals_count?: number
          referred_by?: string | null
          total_earnings?: number
          updated_at?: string | null
          upi_id?: string | null
          user_id?: string
          username?: string | null
          weekly_earnings?: number
          withdrawable_balance?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard_public: {
        Row: {
          ads_watched: number | null
          avatar_url: string | null
          display_name: string | null
          referrals_count: number | null
          total_earnings: number | null
        }
        ComputedFields: never
        Insert: {
          ads_watched?: number | null
          avatar_url?: string | null
          display_name?: string | null
          referrals_count?: number | null
          total_earnings?: number | null
        }
        Update: {
          ads_watched?: number | null
          avatar_url?: string | null
          display_name?: string | null
          referrals_count?: number | null
          total_earnings?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      admin_lift_ban: { Args: { p_ban_id: string }; Returns: Json }
      admin_unlink_device: {
        Args: { p_registration_id: string }
        Returns: Json
      }
      apply_referral_code: {
        Args: { p_referral_code: string; p_user_id: string }
        Returns: Json
      }
      approve_social_task: {
        Args: {
          p_admin_notes?: string
          p_approved: boolean
          p_submission_id: string
        }
        Returns: Json
      }
      award_badge: {
        Args: {
          p_badge_description?: string
          p_badge_key: string
          p_badge_name: string
          p_user_id: string
        }
        Returns: boolean
      }
      check_and_award_badges: { Args: { p_user_id: string }; Returns: Json }
      check_and_register_device: {
        Args: { p_device_id_hash: string; p_platform?: string }
        Returns: Json
      }
      check_rate_limit: {
        Args: {
          p_endpoint: string
          p_max_requests: number
          p_user_id: string
          p_window_minutes: number
        }
        Returns: boolean
      }
      claim_daily_reward: { Args: { p_user_id: string }; Returns: Json }
      complete_survey: {
        Args: { p_answers?: Json; p_task_id: string; p_user_id: string }
        Returns: Json
      }
      get_public_leaderboard: {
        Args: { limit_count?: number }
        Returns: {
          ads_watched: number
          avatar_url: string
          display_name: string
          is_current_user: boolean
          rank_position: number
          referrals_count: number
          total_earnings: number
        }[]
      }
      get_user_roles: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"][]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_task_progress: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      is_current_user_banned: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      pay_pending_referral_bonus: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      purchase_gift_card: {
        Args: { p_email?: string; p_product_id: string; p_user_id: string }
        Returns: Json
      }
      record_ad_completion: {
        Args: { p_ad_duration: number; p_user_id: string }
        Returns: Json
      }
      redeem_gift_card: {
        Args: { p_code: string; p_user_id: string }
        Returns: Json
      }
      secure_admin_lift_ban: {
        Args: { p_actor_id: string; p_ban_id: string }
        Returns: Json
      }
      secure_admin_unlink_device: {
        Args: { p_actor_id: string; p_registration_id: string }
        Returns: Json
      }
      secure_apply_referral_code: {
        Args: { p_actor_id: string; p_referral_code: string; p_user_id: string }
        Returns: Json
      }
      secure_approve_social_task: {
        Args: {
          p_actor_id: string
          p_admin_notes?: string
          p_approved: boolean
          p_submission_id: string
        }
        Returns: Json
      }
      secure_check_and_award_badges: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: Json
      }
      secure_check_and_register_device: {
        Args: {
          p_actor_id: string
          p_device_id_hash: string
          p_platform?: string
        }
        Returns: Json
      }
      secure_claim_daily_reward: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: Json
      }
      secure_get_public_leaderboard: {
        Args: { limit_count?: number; p_actor_id: string }
        Returns: {
          ads_watched: number
          avatar_url: string
          display_name: string
          is_current_user: boolean
          rank_position: number
          referrals_count: number
          total_earnings: number
        }[]
      }
      secure_is_current_user_banned: {
        Args: { p_actor_id: string }
        Returns: Json
      }
      secure_purchase_gift_card: {
        Args: {
          p_actor_id: string
          p_email?: string
          p_product_id: string
          p_user_id: string
        }
        Returns: Json
      }
      secure_record_ad_completion: {
        Args: { p_actor_id: string; p_ad_duration: number; p_user_id: string }
        Returns: Json
      }
      secure_redeem_gift_card: {
        Args: { p_actor_id: string; p_code: string; p_user_id: string }
        Returns: Json
      }
      secure_spin_wheel: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: Json
      }
      spin_wheel: { Args: { p_user_id: string }; Returns: Json }
      verify_admin_access: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const

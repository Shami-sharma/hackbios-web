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
      alerts: {
        Row: {
          acknowledged_at: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          latitude: number | null
          location_name: string
          longitude: number | null
          metadata: Json | null
          ndvi_score: number | null
          pollution_level: string | null
          resolved_at: string | null
          sector: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
          status: Database["public"]["Enums"]["alert_status"]
          title: string
          triggered_at: string
          type: Database["public"]["Enums"]["alert_type"]
          updated_at: string
          zone: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          latitude?: number | null
          location_name: string
          longitude?: number | null
          metadata?: Json | null
          ndvi_score?: number | null
          pollution_level?: string | null
          resolved_at?: string | null
          sector?: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
          status?: Database["public"]["Enums"]["alert_status"]
          title: string
          triggered_at?: string
          type: Database["public"]["Enums"]["alert_type"]
          updated_at?: string
          zone?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          latitude?: number | null
          location_name?: string
          longitude?: number | null
          metadata?: Json | null
          ndvi_score?: number | null
          pollution_level?: string | null
          resolved_at?: string | null
          sector?: string | null
          severity?: Database["public"]["Enums"]["alert_severity"]
          status?: Database["public"]["Enums"]["alert_status"]
          title?: string
          triggered_at?: string
          type?: Database["public"]["Enums"]["alert_type"]
          updated_at?: string
          zone?: string | null
        }
        Relationships: []
      }
      auto_dispatch_rules: {
        Row: {
          alert_types: Database["public"]["Enums"]["alert_type"][] | null
          auto_dispatch_enabled: boolean
          conditions: Json
          created_at: string
          enabled: boolean
          id: string
          min_severity: Database["public"]["Enums"]["alert_severity"]
          name: string
          notification_template: string | null
          priority: number
          sectors: string[] | null
          team_id: string | null
          updated_at: string
        }
        Insert: {
          alert_types?: Database["public"]["Enums"]["alert_type"][] | null
          auto_dispatch_enabled?: boolean
          conditions?: Json
          created_at?: string
          enabled?: boolean
          id?: string
          min_severity?: Database["public"]["Enums"]["alert_severity"]
          name: string
          notification_template?: string | null
          priority?: number
          sectors?: string[] | null
          team_id?: string | null
          updated_at?: string
        }
        Update: {
          alert_types?: Database["public"]["Enums"]["alert_type"][] | null
          auto_dispatch_enabled?: boolean
          conditions?: Json
          created_at?: string
          enabled?: boolean
          id?: string
          min_severity?: Database["public"]["Enums"]["alert_severity"]
          name?: string
          notification_template?: string | null
          priority?: number
          sectors?: string[] | null
          team_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_dispatch_rules_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "field_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      dispatches: {
        Row: {
          action_taken: string | null
          alert_id: string
          arrived_at: string | null
          completed_at: string | null
          created_at: string
          dispatched_at: string | null
          id: string
          notes: string | null
          on_site_images: string[] | null
          status: Database["public"]["Enums"]["dispatch_status"]
          team_id: string | null
          updated_at: string
        }
        Insert: {
          action_taken?: string | null
          alert_id: string
          arrived_at?: string | null
          completed_at?: string | null
          created_at?: string
          dispatched_at?: string | null
          id?: string
          notes?: string | null
          on_site_images?: string[] | null
          status?: Database["public"]["Enums"]["dispatch_status"]
          team_id?: string | null
          updated_at?: string
        }
        Update: {
          action_taken?: string | null
          alert_id?: string
          arrived_at?: string | null
          completed_at?: string | null
          created_at?: string
          dispatched_at?: string | null
          id?: string
          notes?: string | null
          on_site_images?: string[] | null
          status?: Database["public"]["Enums"]["dispatch_status"]
          team_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispatches_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "field_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      field_teams: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          current_location: string | null
          id: string
          latitude: number | null
          longitude: number | null
          members: string[] | null
          name: string
          specialization: string[] | null
          status: string
          updated_at: string
        }
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          current_location?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          members?: string[] | null
          name: string
          specialization?: string[] | null
          status?: string
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          current_location?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          members?: string[] | null
          name?: string
          specialization?: string[] | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          alert_types: Database["public"]["Enums"]["alert_type"][] | null
          created_at: string
          email_enabled: boolean
          id: string
          push_enabled: boolean
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          sectors: string[] | null
          severity_threshold: Database["public"]["Enums"]["alert_severity"]
          sms_enabled: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          alert_types?: Database["public"]["Enums"]["alert_type"][] | null
          created_at?: string
          email_enabled?: boolean
          id?: string
          push_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          sectors?: string[] | null
          severity_threshold?: Database["public"]["Enums"]["alert_severity"]
          sms_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          alert_types?: Database["public"]["Enums"]["alert_type"][] | null
          created_at?: string
          email_enabled?: boolean
          id?: string
          push_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          sectors?: string[] | null
          severity_threshold?: Database["public"]["Enums"]["alert_severity"]
          sms_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      alert_severity: "low" | "medium" | "high" | "critical"
      alert_status:
        | "active"
        | "acknowledged"
        | "in_progress"
        | "resolved"
        | "dismissed"
      alert_type:
        | "smoke"
        | "dust"
        | "gas"
        | "green_loss"
        | "pollution_spike"
        | "ndvi_drop"
        | "device_offline"
      dispatch_status:
        | "pending"
        | "dispatched"
        | "en_route"
        | "on_site"
        | "completed"
        | "cancelled"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      alert_severity: ["low", "medium", "high", "critical"],
      alert_status: [
        "active",
        "acknowledged",
        "in_progress",
        "resolved",
        "dismissed",
      ],
      alert_type: [
        "smoke",
        "dust",
        "gas",
        "green_loss",
        "pollution_spike",
        "ndvi_drop",
        "device_offline",
      ],
      dispatch_status: [
        "pending",
        "dispatched",
        "en_route",
        "on_site",
        "completed",
        "cancelled",
      ],
    },
  },
} as const

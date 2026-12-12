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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      client_errors: {
        Row: {
          app_version: string | null
          created_at: string
          id: string
          message: string
          route: string | null
          source: string
          stack: string | null
          user_agent: string | null
          viewport: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          created_at?: string
          id?: string
          message: string
          route?: string | null
          source?: string
          stack?: string | null
          user_agent?: string | null
          viewport?: string | null
        }
        Update: {
          app_version?: string | null
          created_at?: string
          id?: string
          message?: string
          route?: string | null
          source?: string
          stack?: string | null
          user_agent?: string | null
          viewport?: string | null
        }
        Relationships: []
      }
      crop_notes: {
        Row: {
          body: string
          created_at: string
          crop: string | null
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          crop?: string | null
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          crop?: string | null
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      diagnoses: {
        Row: {
          answer: string
          created_at: string
          crop: string | null
          id: string
          photo_paths: string[]
          symptoms: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          crop?: string | null
          id?: string
          photo_paths?: string[]
          symptoms?: string | null
          user_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          crop?: string | null
          id?: string
          photo_paths?: string[]
          symptoms?: string | null
          user_id?: string
        }
        Relationships: []
      }
      published_content: {
        Row: {
          authors: string[]
          created_at: string
          id: string
          in_book: string
          kind: string
          publication_year: number | null
          status: string
          summary: string
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          authors?: string[]
          created_at?: string
          id?: string
          in_book?: string
          kind?: string
          publication_year?: number | null
          status?: string
          summary?: string
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          authors?: string[]
          created_at?: string
          id?: string
          in_book?: string
          kind?: string
          publication_year?: number | null
          status?: string
          summary?: string
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      symptom_logs: {
        Row: {
          created_at: string
          crop: string
          id: string
          notes: string | null
          observed_on: string
          plot: string | null
          severity: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crop: string
          id?: string
          notes?: string | null
          observed_on?: string
          plot?: string | null
          severity: number
          user_id: string
        }
        Update: {
          created_at?: string
          crop?: string
          id?: string
          notes?: string | null
          observed_on?: string
          plot?: string | null
          severity?: number
          user_id?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          message: string
          organization: string
          permission_granted: boolean
          photo_url: string | null
          position: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          message: string
          organization: string
          permission_granted: boolean
          photo_url?: string | null
          position: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string
          organization?: string
          permission_granted?: boolean
          photo_url?: string | null
          position?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitor_page_views: {
        Row: {
          country: string | null
          created_at: string
          device: string
          id: string
          path: string
          source: string
          visit_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          device: string
          id: string
          path: string
          source: string
          visit_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          device?: string
          id?: string
          path?: string
          source?: string
          visit_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_testimonials: {
        Row: {
          created_at: string | null
          full_name: string | null
          id: string | null
          message: string | null
          organization: string | null
          photo_url: string | null
          position: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          message?: string | null
          organization?: string | null
          photo_url?: string | null
          position?: string | null
        }
        Update: {
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          message?: string | null
          organization?: string | null
          photo_url?: string | null
          position?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      admin_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      get_approved_testimonials: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          full_name: string
          id: string
          message: string
          organization: string
          photo_url: string
          position: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_approved_testimonial_photo: {
        Args: { _name: string }
        Returns: boolean
      }
      visitor_statistics: { Args: { _days?: number }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const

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
  __InternalBackend: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string
          id: string
          message: string | null
          name: string
          preferred_date: string
          status: string
          whatsapp_no: string
        }
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          name: string
          preferred_date: string
          status?: string
          whatsapp_no: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          name?: string
          preferred_date?: string
          status?: string
          whatsapp_no?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
        }
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
        }
        Relationships: []
      }
      before_after: {
        Row: {
          after_image_url: string
          before_image_url: string
          caption: string | null
          created_at: string
          display_order: number
          id: string
          is_active: boolean
        }
        Insert: {
          after_image_url: string
          before_image_url: string
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
        }
        Update: {
          after_image_url?: string
          before_image_url?: string
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
        }
        Relationships: []
      }
      before_after_videos: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          kind: string
          label: string | null
          media_has_label: boolean
          video_type: string
          video_url: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          kind?: string
          label?: string | null
          media_has_label?: boolean
          video_type?: string
          video_url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          kind?: string
          label?: string | null
          media_has_label?: boolean
          video_type?: string
          video_url?: string
        }
        Relationships: []
      }
      blogs: {
        Row: {
          content: string
          created_at: string
          excerpt: string | null
          id: string
          image_url: string | null
          is_published: boolean
          published_at: string | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content?: string
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_leads: {
        Row: {
          created_at: string
          email: string | null
          id: string
          message: string | null
          name: string
          phone: string
          status: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          message?: string | null
          name: string
          phone: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          message?: string | null
          name?: string
          phone?: string
          status?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          keywords: string[]
          question: string
        }
        Insert: {
          answer: string
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          keywords?: string[]
          question: string
        }
        Update: {
          answer?: string
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          keywords?: string[]
          question?: string
        }
        Relationships: []
      }
      gallery: {
        Row: {
          caption: string | null
          created_at: string
          display_order: number
          id: string
          image_url: string
          is_active: boolean
        }
        Insert: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url: string
          is_active?: boolean
        }
        Update: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string
          is_active?: boolean
        }
        Relationships: []
      }
      media_assets: {
        Row: {
          alt_text: string | null
          category: string | null
          created_at: string
          file_name: string | null
          file_size_kb: number | null
          id: string
          is_converted: boolean
          original_path: string
          source_type: string
          updated_at: string
          webp_url: string | null
        }
        Insert: {
          alt_text?: string | null
          category?: string | null
          created_at?: string
          file_name?: string | null
          file_size_kb?: number | null
          id?: string
          is_converted?: boolean
          original_path: string
          source_type?: string
          updated_at?: string
          webp_url?: string | null
        }
        Update: {
          alt_text?: string | null
          category?: string | null
          created_at?: string
          file_name?: string | null
          file_size_kb?: number | null
          id?: string
          is_converted?: boolean
          original_path?: string
          source_type?: string
          updated_at?: string
          webp_url?: string | null
        }
        Relationships: []
      }
      seo_area_pages: {
        Row: {
          area_name: string | null
          body_content: string | null
          city_id: string
          created_at: string
          display_order: number
          distance_from_clinic: string | null
          focus_keywords: string | null
          h1_main_keyword: string
          h2_secondary_keyword: string | null
          id: string
          intro_content: string | null
          is_active: boolean
          landmark: string | null
          meta_description: string | null
          meta_title: string | null
          pincode: string | null
          slug: string
          tertiary_keywords: string[] | null
          updated_at: string
        }
        Insert: {
          area_name?: string | null
          body_content?: string | null
          city_id: string
          created_at?: string
          display_order?: number
          distance_from_clinic?: string | null
          focus_keywords?: string | null
          h1_main_keyword: string
          h2_secondary_keyword?: string | null
          id?: string
          intro_content?: string | null
          is_active?: boolean
          landmark?: string | null
          meta_description?: string | null
          meta_title?: string | null
          pincode?: string | null
          slug: string
          tertiary_keywords?: string[] | null
          updated_at?: string
        }
        Update: {
          area_name?: string | null
          body_content?: string | null
          city_id?: string
          created_at?: string
          display_order?: number
          distance_from_clinic?: string | null
          focus_keywords?: string | null
          h1_main_keyword?: string
          h2_secondary_keyword?: string | null
          id?: string
          intro_content?: string | null
          is_active?: boolean
          landmark?: string | null
          meta_description?: string | null
          meta_title?: string | null
          pincode?: string | null
          slug?: string
          tertiary_keywords?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "seo_area_pages_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "seo_cities"
            referencedColumns: ["id"]
          },
        ]
      }
      seo_cities: {
        Row: {
          created_at: string
          display_order: number
          hero_intro: string | null
          hindi: string | null
          id: string
          is_active: boolean
          meta_description: string | null
          meta_title: string | null
          name: string
          slug: string
          state: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          hero_intro?: string | null
          hindi?: string | null
          id?: string
          is_active?: boolean
          meta_description?: string | null
          meta_title?: string | null
          name: string
          slug: string
          state?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          hero_intro?: string | null
          hindi?: string | null
          id?: string
          is_active?: boolean
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          slug?: string
          state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      seo_settings: {
        Row: {
          canonical_url: string | null
          created_at: string
          external_links: string | null
          focus_keywords: string | null
          id: string
          internal_links: string | null
          jsonld_schema: string | null
          meta_description: string | null
          meta_title: string | null
          og_description: string | null
          og_image: string | null
          og_title: string | null
          page_path: string
          robots_meta: string | null
          updated_at: string
        }
        Insert: {
          canonical_url?: string | null
          created_at?: string
          external_links?: string | null
          focus_keywords?: string | null
          id?: string
          internal_links?: string | null
          jsonld_schema?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          page_path: string
          robots_meta?: string | null
          updated_at?: string
        }
        Update: {
          canonical_url?: string | null
          created_at?: string
          external_links?: string | null
          focus_keywords?: string | null
          id?: string
          internal_links?: string | null
          jsonld_schema?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          page_path?: string
          robots_meta?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: string
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          created_at: string
          display_order: number
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          rating: number
          text: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          rating?: number
          text: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          rating?: number
          text?: string
        }
        Relationships: []
      }
      treatments: {
        Row: {
          created_at: string
          display_order: number
          full_desc: string
          hindi: string
          id: string
          image_url: string | null
          is_active: boolean
          short_desc: string
          slug: string
          symptoms: string[] | null
          title: string
          updated_at: string
          when_to_see: string | null
        }
        Insert: {
          created_at?: string
          display_order?: number
          full_desc?: string
          hindi?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          short_desc?: string
          slug: string
          symptoms?: string[] | null
          title: string
          updated_at?: string
          when_to_see?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          full_desc?: string
          hindi?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          short_desc?: string
          slug?: string
          symptoms?: string[] | null
          title?: string
          updated_at?: string
          when_to_see?: string | null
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalBackend">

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
      app_role: ["admin", "user"],
    },
  },
} as const

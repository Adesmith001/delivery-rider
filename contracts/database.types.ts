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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          address: string
          customer_id: string
          id: string
          lat: number
          lng: number
          name: string
          phone: string
        }
        Insert: {
          address: string
          customer_id?: string
          id?: string
          lat: number
          lng: number
          name: string
          phone: string
        }
        Update: {
          address?: string
          customer_id?: string
          id?: string
          lat?: number
          lng?: number
          name?: string
          phone?: string
        }
        Relationships: [
          {
            foreignKeyName: "addresses_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: Json
          entity_id: string
          id: number
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: Json
          entity_id: string
          id?: never
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: Json
          entity_id?: string
          id?: never
        }
        Relationships: []
      }
      categories: {
        Row: {
          active: boolean
          department: string
          id: string
          name: string
        }
        Insert: {
          active?: boolean
          department: string
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          department?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      modifiers: {
        Row: {
          active: boolean
          id: string
          name: string
          price_kobo: number
          product_id: string
        }
        Insert: {
          active?: boolean
          id?: string
          name: string
          price_kobo: number
          product_id: string
        }
        Update: {
          active?: boolean
          id?: string
          name?: string
          price_kobo?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "modifiers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_outbox: {
        Row: {
          attempts: number
          body: string
          claimed_until: string | null
          created_at: string
          id: number
          order_id: string | null
          sent_at: string | null
          title: string
          user_id: string
        }
        Insert: {
          attempts?: number
          body: string
          claimed_until?: string | null
          created_at?: string
          id?: never
          order_id?: string | null
          sent_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          attempts?: number
          body?: string
          claimed_until?: string | null
          created_at?: string
          id?: never
          order_id?: string | null
          sent_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_outbox_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_outbox_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      offers: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          order_id: string
          rider_id: string
          status: string
        }
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          order_id: string
          rider_id: string
          status?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          order_id?: string
          rider_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "offers_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "riders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          id: string
          modifiers: Json
          name: string
          order_id: string
          product_id: string
          quantity: number
          unit_kobo: number
        }
        Insert: {
          id?: string
          modifiers?: Json
          name: string
          order_id: string
          product_id: string
          quantity: number
          unit_kobo: number
        }
        Update: {
          id?: string
          modifiers?: Json
          name?: string
          order_id?: string
          product_id?: string
          quantity?: number
          unit_kobo?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_secrets: {
        Row: {
          order_id: string
          pin: string
        }
        Insert: {
          order_id: string
          pin: string
        }
        Update: {
          order_id?: string
          pin?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_secrets_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: Json
          cash_collected: boolean
          cash_reconciled: boolean
          created_at: string
          customer_id: string
          exception_reason: string | null
          fee_kobo: number
          id: string
          payment_method: string
          payment_status: string
          pin_attempts: number
          request_id: string
          reserved_until: string | null
          rider_id: string | null
          status: string
          stock_released: boolean
          subtotal_kobo: number
          total_kobo: number
          updated_at: string
        }
        Insert: {
          address: Json
          cash_collected?: boolean
          cash_reconciled?: boolean
          created_at?: string
          customer_id: string
          exception_reason?: string | null
          fee_kobo: number
          id?: string
          payment_method: string
          payment_status?: string
          pin_attempts?: number
          request_id: string
          reserved_until?: string | null
          rider_id?: string | null
          status: string
          stock_released?: boolean
          subtotal_kobo: number
          total_kobo: number
          updated_at?: string
        }
        Update: {
          address?: Json
          cash_collected?: boolean
          cash_reconciled?: boolean
          created_at?: string
          customer_id?: string
          exception_reason?: string | null
          fee_kobo?: number
          id?: string
          payment_method?: string
          payment_status?: string
          pin_attempts?: number
          request_id?: string
          reserved_until?: string | null
          rider_id?: string | null
          status?: string
          stock_released?: boolean
          subtotal_kobo?: number
          total_kobo?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_events: {
        Row: {
          event_type: string
          id: string
          payload: Json
          processed_at: string
        }
        Insert: {
          event_type: string
          id: string
          payload: Json
          processed_at?: string
        }
        Update: {
          event_type?: string
          id?: string
          payload?: Json
          processed_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          charge_id: string | null
          checkout_id: string | null
          checkout_url: string | null
          order_id: string
          provider_status: string | null
          refund_id: string | null
          refund_reference: string | null
          refund_status: string | null
          updated_at: string
        }
        Insert: {
          charge_id?: string | null
          checkout_id?: string | null
          checkout_url?: string | null
          order_id: string
          provider_status?: string | null
          refund_id?: string | null
          refund_reference?: string | null
          refund_status?: string | null
          updated_at?: string
        }
        Update: {
          charge_id?: string | null
          checkout_id?: string | null
          checkout_url?: string | null
          order_id?: string
          provider_status?: string | null
          refund_id?: string | null
          refund_reference?: string | null
          refund_status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean
          category_id: string | null
          department: string
          description: string
          id: string
          image_url: string
          name: string
          price_kobo: number
          stock: number
        }
        Insert: {
          active?: boolean
          category_id?: string | null
          department: string
          description?: string
          id: string
          image_url?: string
          name: string
          price_kobo: number
          stock?: number
        }
        Update: {
          active?: boolean
          category_id?: string | null
          department?: string
          description?: string
          id?: string
          image_url?: string
          name?: string
          price_kobo?: number
          stock?: number
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          id: string
          name: string
          phone: string
          role: string
        }
        Insert: {
          active?: boolean
          id: string
          name?: string
          phone?: string
          role?: string
        }
        Update: {
          active?: boolean
          id?: string
          name?: string
          phone?: string
          role?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string
          token: string
          user_id: string
        }
        Insert: {
          created_at?: string
          token: string
          user_id?: string
        }
        Update: {
          created_at?: string
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_locations: {
        Row: {
          accuracy: number
          lat: number
          lng: number
          recorded_at: string
          rider_id: string
        }
        Insert: {
          accuracy: number
          lat: number
          lng: number
          recorded_at?: string
          rider_id: string
        }
        Update: {
          accuracy?: number
          lat?: number
          lng?: number
          recorded_at?: string
          rider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rider_locations_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: true
            referencedRelation: "riders"
            referencedColumns: ["id"]
          },
        ]
      }
      riders: {
        Row: {
          available: boolean
          created_at: string
          heartbeat_at: string | null
          id: string
        }
        Insert: {
          available?: boolean
          created_at?: string
          heartbeat_at?: string | null
          id: string
        }
        Update: {
          available?: boolean
          created_at?: string
          heartbeat_at?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "riders_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          auto_dispatch: boolean
          id: string
          name: string
          pickup_address: string
          pickup_lat: number
          pickup_lng: number
        }
        Insert: {
          auto_dispatch?: boolean
          id: string
          name?: string
          pickup_address: string
          pickup_lat: number
          pickup_lng: number
        }
        Update: {
          auto_dispatch?: boolean
          id?: string
          name?: string
          pickup_address?: string
          pickup_lat?: number
          pickup_lng?: number
        }
        Relationships: []
      }
      zones: {
        Row: {
          active: boolean
          fee_kobo: number
          id: string
          lat: number
          lng: number
          name: string
          radius_m: number
        }
        Insert: {
          active?: boolean
          fee_kobo: number
          id?: string
          lat: number
          lng: number
          name: string
          radius_m: number
        }
        Update: {
          active?: boolean
          fee_kobo?: number
          id?: string
          lat?: number
          lng?: number
          name?: string
          radius_m?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_payment_event: {
        Args: { p_data: Json; p_id: string; p_type: string }
        Returns: undefined
      }
      assign_rider: {
        Args: { p_order_id: string; p_rider_id: string }
        Returns: Json
      }
      cancel_order: { Args: { p_order_id: string }; Returns: Json }
      claim_notifications: {
        Args: never
        Returns: {
          attempts: number
          body: string
          claimed_until: string | null
          created_at: string
          id: number
          order_id: string | null
          sent_at: string | null
          title: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "notification_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      dispatch_orders: { Args: never; Returns: number }
      distance_m: {
        Args: { a: number; b: number; c: number; d: number }
        Returns: number
      }
      expire_reservations: { Args: never; Returns: number }
      finish_refund: {
        Args: { p_order_id: string; p_refund_id: string }
        Returns: undefined
      }
      is_manager: { Args: never; Returns: boolean }
      is_staff: { Args: never; Returns: boolean }
      place_order: {
        Args: {
          p_address_id: string
          p_expected_total_kobo?: number
          p_lines: Json
          p_payment_method: string
          p_request_id: string
        }
        Returns: Json
      }
      prepare_refund: { Args: { p_order_id: string }; Returns: Json }
      quote_order: {
        Args: { p_address_id: string; p_lines: Json }
        Returns: Json
      }
      reconcile_cash: { Args: { p_order_id: string }; Returns: Json }
      record_reimbursement: {
        Args: { p_order_id: string; p_reference: string }
        Returns: undefined
      }
      register_push_token: { Args: { p_token: string }; Returns: undefined }
      release_stock: { Args: { p_order_id: string }; Returns: undefined }
      require_user: { Args: never; Returns: string }
      resolve_exception: {
        Args: { p_order_id: string; p_reason: string; p_status: string }
        Returns: Json
      }
      respond_offer: {
        Args: { p_accept: boolean; p_offer_id: string }
        Returns: Json
      }
      set_profile: {
        Args: {
          p_active: boolean
          p_name: string
          p_phone: string
          p_role: string
          p_user_id: string
        }
        Returns: undefined
      }
      set_rider_availability: {
        Args: { p_available: boolean }
        Returns: undefined
      }
      track_order: { Args: { p_order_id: string }; Returns: Json }
      transition_order: {
        Args: {
          p_cash_collected?: boolean
          p_order_id: string
          p_pin?: string
          p_status: string
        }
        Returns: Json
      }
      update_location: {
        Args: { p_accuracy: number; p_lat: number; p_lng: number }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

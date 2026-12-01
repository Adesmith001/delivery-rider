// Generated from migration catalogs by scripts/generate-types.mjs.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
export interface Database { public: { Tables: {
 addresses: {
  Row: {
   id: string;
   customer_id: string;
   name: string;
   phone: string;
   address: string;
   lat: number;
   lng: number;
  };
  Insert: {
   id?: string;
   customer_id?: string;
   name: string;
   phone: string;
   address: string;
   lat: number;
   lng: number;
  };
  Update: {
   id?: string;
   customer_id?: string;
   name?: string;
   phone?: string;
   address?: string;
   lat?: number;
   lng?: number;
  };
  Relationships: [];
 };
 audit_events: {
  Row: {
   id: number;
   actor_id: string | null;
   entity_id: string;
   action: string;
   details: Json;
   created_at: string;
  };
  Insert: {
   id?: number;
   actor_id?: string | null;
   entity_id: string;
   action: string;
   details?: Json;
   created_at?: string;
  };
  Update: {
   id?: number;
   actor_id?: string | null;
   entity_id?: string;
   action?: string;
   details?: Json;
   created_at?: string;
  };
  Relationships: [];
 };
 categories: {
  Row: {
   id: string;
   name: string;
   department: string;
   active: boolean;
  };
  Insert: {
   id?: string;
   name: string;
   department: string;
   active?: boolean;
  };
  Update: {
   id?: string;
   name?: string;
   department?: string;
   active?: boolean;
  };
  Relationships: [];
 };
 modifiers: {
  Row: {
   id: string;
   product_id: string;
   name: string;
   price_kobo: number;
   active: boolean;
  };
  Insert: {
   id?: string;
   product_id: string;
   name: string;
   price_kobo: number;
   active?: boolean;
  };
  Update: {
   id?: string;
   product_id?: string;
   name?: string;
   price_kobo?: number;
   active?: boolean;
  };
  Relationships: [];
 };
 notification_outbox: {
  Row: {
   id: number;
   user_id: string;
   title: string;
   body: string;
   order_id: string | null;
   sent_at: string | null;
   attempts: number;
   created_at: string;
   claimed_until: string | null;
  };
  Insert: {
   id?: number;
   user_id: string;
   title: string;
   body: string;
   order_id?: string | null;
   sent_at?: string | null;
   attempts?: number;
   created_at?: string;
   claimed_until?: string | null;
  };
  Update: {
   id?: number;
   user_id?: string;
   title?: string;
   body?: string;
   order_id?: string | null;
   sent_at?: string | null;
   attempts?: number;
   created_at?: string;
   claimed_until?: string | null;
  };
  Relationships: [];
 };
 offers: {
  Row: {
   id: string;
   order_id: string;
   rider_id: string;
   status: string;
   expires_at: string;
   created_at: string;
  };
  Insert: {
   id?: string;
   order_id: string;
   rider_id: string;
   status?: string;
   expires_at?: string;
   created_at?: string;
  };
  Update: {
   id?: string;
   order_id?: string;
   rider_id?: string;
   status?: string;
   expires_at?: string;
   created_at?: string;
  };
  Relationships: [];
 };
 order_items: {
  Row: {
   id: string;
   order_id: string;
   product_id: string;
   name: string;
   quantity: number;
   unit_kobo: number;
   modifiers: Json;
  };
  Insert: {
   id?: string;
   order_id: string;
   product_id: string;
   name: string;
   quantity: number;
   unit_kobo: number;
   modifiers?: Json;
  };
  Update: {
   id?: string;
   order_id?: string;
   product_id?: string;
   name?: string;
   quantity?: number;
   unit_kobo?: number;
   modifiers?: Json;
  };
  Relationships: [];
 };
 order_secrets: {
  Row: {
   order_id: string;
   pin: string;
  };
  Insert: {
   order_id: string;
   pin: string;
  };
  Update: {
   order_id?: string;
   pin?: string;
  };
  Relationships: [];
 };
 orders: {
  Row: {
   id: string;
   customer_id: string;
   request_id: string;
   status: string;
   payment_method: string;
   payment_status: string;
   subtotal_kobo: number;
   fee_kobo: number;
   total_kobo: number;
   address: Json;
   rider_id: string | null;
   pin_attempts: number;
   reserved_until: string | null;
   stock_released: boolean;
   cash_collected: boolean;
   cash_reconciled: boolean;
   exception_reason: string | null;
   created_at: string;
   updated_at: string;
  };
  Insert: {
   id?: string;
   customer_id: string;
   request_id: string;
   status: string;
   payment_method: string;
   payment_status?: string;
   subtotal_kobo: number;
   fee_kobo: number;
   total_kobo: number;
   address: Json;
   rider_id?: string | null;
   pin_attempts?: number;
   reserved_until?: string | null;
   stock_released?: boolean;
   cash_collected?: boolean;
   cash_reconciled?: boolean;
   exception_reason?: string | null;
   created_at?: string;
   updated_at?: string;
  };
  Update: {
   id?: string;
   customer_id?: string;
   request_id?: string;
   status?: string;
   payment_method?: string;
   payment_status?: string;
   subtotal_kobo?: number;
   fee_kobo?: number;
   total_kobo?: number;
   address?: Json;
   rider_id?: string | null;
   pin_attempts?: number;
   reserved_until?: string | null;
   stock_released?: boolean;
   cash_collected?: boolean;
   cash_reconciled?: boolean;
   exception_reason?: string | null;
   created_at?: string;
   updated_at?: string;
  };
  Relationships: [];
 };
 payment_events: {
  Row: {
   id: string;
   event_type: string;
   payload: Json;
   processed_at: string;
  };
  Insert: {
   id: string;
   event_type: string;
   payload: Json;
   processed_at?: string;
  };
  Update: {
   id?: string;
   event_type?: string;
   payload?: Json;
   processed_at?: string;
  };
  Relationships: [];
 };
 payments: {
  Row: {
   order_id: string;
   checkout_id: string | null;
   checkout_url: string | null;
   charge_id: string | null;
   provider_status: string | null;
   refund_id: string | null;
   refund_status: string | null;
   refund_reference: string | null;
   updated_at: string;
  };
  Insert: {
   order_id: string;
   checkout_id?: string | null;
   checkout_url?: string | null;
   charge_id?: string | null;
   provider_status?: string | null;
   refund_id?: string | null;
   refund_status?: string | null;
   refund_reference?: string | null;
   updated_at?: string;
  };
  Update: {
   order_id?: string;
   checkout_id?: string | null;
   checkout_url?: string | null;
   charge_id?: string | null;
   provider_status?: string | null;
   refund_id?: string | null;
   refund_status?: string | null;
   refund_reference?: string | null;
   updated_at?: string;
  };
  Relationships: [];
 };
 products: {
  Row: {
   id: string;
   category_id: string | null;
   department: string;
   name: string;
   description: string;
   price_kobo: number;
   stock: number;
   active: boolean;
   image_url: string;
  };
  Insert: {
   id: string;
   category_id?: string | null;
   department: string;
   name: string;
   description?: string;
   price_kobo: number;
   stock?: number;
   active?: boolean;
   image_url?: string;
  };
  Update: {
   id?: string;
   category_id?: string | null;
   department?: string;
   name?: string;
   description?: string;
   price_kobo?: number;
   stock?: number;
   active?: boolean;
   image_url?: string;
  };
  Relationships: [];
 };
 profiles: {
  Row: {
   id: string;
   name: string;
   phone: string;
   role: string;
   active: boolean;
  };
  Insert: {
   id: string;
   name?: string;
   phone?: string;
   role?: string;
   active?: boolean;
  };
  Update: {
   id?: string;
   name?: string;
   phone?: string;
   role?: string;
   active?: boolean;
  };
  Relationships: [];
 };
 push_tokens: {
  Row: {
   user_id: string;
   token: string;
   created_at: string;
  };
  Insert: {
   user_id?: string;
   token: string;
   created_at?: string;
  };
  Update: {
   user_id?: string;
   token?: string;
   created_at?: string;
  };
  Relationships: [];
 };
 rider_locations: {
  Row: {
   rider_id: string;
   lat: number;
   lng: number;
   accuracy: number;
   recorded_at: string;
  };
  Insert: {
   rider_id: string;
   lat: number;
   lng: number;
   accuracy: number;
   recorded_at?: string;
  };
  Update: {
   rider_id?: string;
   lat?: number;
   lng?: number;
   accuracy?: number;
   recorded_at?: string;
  };
  Relationships: [];
 };
 riders: {
  Row: {
   id: string;
   available: boolean;
   heartbeat_at: string | null;
   created_at: string;
  };
  Insert: {
   id: string;
   available?: boolean;
   heartbeat_at?: string | null;
   created_at?: string;
  };
  Update: {
   id?: string;
   available?: boolean;
   heartbeat_at?: string | null;
   created_at?: string;
  };
  Relationships: [];
 };
 settings: {
  Row: {
   id: string;
   name: string;
   pickup_address: string;
   pickup_lat: number;
   pickup_lng: number;
   auto_dispatch: boolean;
  };
  Insert: {
   id: string;
   name?: string;
   pickup_address: string;
   pickup_lat: number;
   pickup_lng: number;
   auto_dispatch?: boolean;
  };
  Update: {
   id?: string;
   name?: string;
   pickup_address?: string;
   pickup_lat?: number;
   pickup_lng?: number;
   auto_dispatch?: boolean;
  };
  Relationships: [];
 };
 zones: {
  Row: {
   id: string;
   name: string;
   lat: number;
   lng: number;
   radius_m: number;
   fee_kobo: number;
   active: boolean;
  };
  Insert: {
   id?: string;
   name: string;
   lat: number;
   lng: number;
   radius_m: number;
   fee_kobo: number;
   active?: boolean;
  };
  Update: {
   id?: string;
   name?: string;
   lat?: number;
   lng?: number;
   radius_m?: number;
   fee_kobo?: number;
   active?: boolean;
  };
  Relationships: [];
 };
}; Views: Record<string, never>; Functions: {
 apply_payment_event: { Args: { p_id: string; p_type: string; p_data: Json }; Returns: undefined };
 assign_rider: { Args: { p_order_id: string; p_rider_id: string }; Returns: Json };
 cancel_order: { Args: { p_order_id: string }; Returns: Json };
 claim_notifications: { Args: Record<string, never>; Returns: string[] };
 dispatch_orders: { Args: Record<string, never>; Returns: number };
 distance_m: { Args: { a: number; b: number; c: number; d: number }; Returns: number };
 expire_reservations: { Args: Record<string, never>; Returns: number };
 finish_refund: { Args: { p_order_id: string; p_refund_id: string }; Returns: undefined };
 is_manager: { Args: Record<string, never>; Returns: boolean };
 is_staff: { Args: Record<string, never>; Returns: boolean };
 place_order: { Args: { p_lines: Json; p_address_id: string; p_payment_method: string; p_request_id: string; p_expected_total_kobo?: number }; Returns: Json };
 prepare_refund: { Args: { p_order_id: string }; Returns: Json };
 quote_order: { Args: { p_lines: Json; p_address_id: string }; Returns: Json };
 reconcile_cash: { Args: { p_order_id: string }; Returns: Json };
 record_reimbursement: { Args: { p_order_id: string; p_reference: string }; Returns: undefined };
 release_stock: { Args: { p_order_id: string }; Returns: undefined };
 require_user: { Args: Record<string, never>; Returns: string };
 resolve_exception: { Args: { p_order_id: string; p_reason: string; p_status: string }; Returns: Json };
 respond_offer: { Args: { p_offer_id: string; p_accept: boolean }; Returns: Json };
 set_profile: { Args: { p_user_id: string; p_name: string; p_phone: string; p_role: string; p_active: boolean }; Returns: undefined };
 set_rider_availability: { Args: { p_available: boolean }; Returns: undefined };
 track_order: { Args: { p_order_id: string }; Returns: Json };
 transition_order: { Args: { p_order_id: string; p_status: string; p_pin?: string; p_cash_collected?: boolean }; Returns: Json };
 update_location: { Args: { p_lat: number; p_lng: number; p_accuracy: number }; Returns: undefined };
}; Enums: Record<string, never>; CompositeTypes: Record<string, never> } }

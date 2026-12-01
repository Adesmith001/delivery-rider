/** Stable v1 transport contracts. Database types are generated separately from migrations. */
export type Role = 'customer' | 'rider' | 'dispatcher' | 'manager';
export type OrderStatus = 'awaiting_payment' | 'placed' | 'preparing' | 'ready' | 'picked_up' | 'delivered' | 'cancelled' | 'payment_exception' | 'delivery_exception';
export interface BasketLine { product_id: string; quantity: number; modifier_ids?: string[] }
export interface Address { id: string; customer_id: string; name: string; phone: string; address: string; lat: number; lng: number }
export interface Product { id: string; category_id: string | null; department: 'restaurant'|'supermarket'; name: string; description: string; price_kobo: number; stock: number; active: boolean; image_url: string }
export interface Quote { subtotal_kobo: number; fee_kobo: number; total_kobo: number; zone_id: string; lines: { product_id: string; name: string; quantity: number; unit_kobo: number; modifiers: unknown[] }[] }
export interface Order { id: string; customer_id: string; rider_id: string|null; status: OrderStatus; payment_method: 'cash'|'bachs'; payment_status: string; subtotal_kobo: number; fee_kobo: number; total_kobo: number; address: Address; pin: string; cash_collected: boolean; cash_reconciled: boolean; exception_reason: string|null; created_at: string; updated_at: string }
export interface Offer { id: string; order_id: string; rider_id: string; status: 'pending'|'accepted'|'declined'|'expired'|'cancelled'; expires_at: string; created_at: string }
export interface Location { rider_id: string; lat: number; lng: number; accuracy: number; recorded_at: string }
export interface Tracking { order: Order; location: Location|null }
export const API_VERSION = 1;
// Supabase RPC argument names are exact. Errors use Supabase's standard error.message.
// quote_order({p_lines: BasketLine[], p_address_id: uuid}) -> Quote
// place_order({p_lines, p_address_id, p_payment_method, p_request_id: uuid,p_expected_total_kobo?:number}) -> Order
// transition_order({p_order_id, p_status, p_pin: string|null = null,p_cash_collected:boolean=false}) -> Order
// cancel_order({p_order_id}) -> Order
// assign_rider({p_order_id,p_rider_id}) -> Order
// respond_offer({p_offer_id,p_accept:boolean}) -> Order|null
// set_rider_availability({p_available:boolean}) -> void
// update_location({p_lat,p_lng,p_accuracy}) -> void
// track_order({p_order_id}) -> Tracking (customer/assigned rider/staff only)
// reconcile_cash({p_order_id}) -> Order
// resolve_exception({p_order_id,p_reason,p_status:'cancelled'|'delivered'}) -> Order
// set_profile({p_user_id,p_name,p_phone,p_role,p_active}) -> void (manager)
// record_reimbursement({p_order_id,p_reference}) -> void (manager)
// Edge functions: staff-invite {email,name,role:'rider'|'dispatcher'|'manager'} -> {user_id}
// bachs-checkout {order_id} -> {checkout_url,checkout_id}
// bachs-refund {order_id} -> {refund_id,status}|{manual_required:true}
// jobs POST requires Authorization: Bearer JOBS_SECRET, invokes expiry/dispatch/push.

/** Staff-facing tool names. Keep these aligned with SESSION_TOOLS in orchestrator/tools.py. */

export const TOOL_HUMAN: Record<string, string> = {
  check_menu: 'Menu lookup',
  dispatch_delivery: 'New order',
  deliver_parcel: 'Food delivery',
  check_delivery_status: 'Order status',
  amend_delivery: 'Changed an order',
  recall_robot: 'Recalled a robot',
  get_fleet_state: 'Fleet check',
  announce_arrival: 'Announced arrival',
  hotel_info: 'Hotel info',
  escalate_to_frontdesk: 'Escalated to desk',
  end_call: 'Hung up',
};

/** Collapses the tools into the flow diagram's five tool nodes. */
export const TOOL_GROUP: Record<string, string> = {
  check_menu: 'menu',
  dispatch_delivery: 'dispatch',
  deliver_parcel: 'parcel',
  amend_delivery: 'dispatch',
  recall_robot: 'dispatch',
  check_delivery_status: 'status',
  get_fleet_state: 'status',
  announce_arrival: 'status',
  hotel_info: 'info',
  escalate_to_frontdesk: 'escalate',
};

export const ARG_HUMAN: Record<string, string> = {
  room: 'Room',
  items: 'Items',
  priority: 'Priority',
  task_id: 'Order',
  add: 'Added',
  remove: 'Removed',
  new_room: 'New room',
  reason: 'Reason',
  topic: 'Topic',
  source: 'From',
  description: 'What',
};

/** Menu categories accepted by the inventory schema and the voice agent. */
export const CATS = ['food', 'beverage', 'amenity'] as const;

/** Free-form in the DB (dietary_tags is a bare text[]); these are the
 *  suggestions the edit form offers, not a constraint. */
export const TAGS = ['vegan', 'vegetarian', 'gluten-free', 'nut-free', 'halal'] as const;

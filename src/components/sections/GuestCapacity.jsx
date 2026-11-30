import { GUEST_LIMITS } from "../../config/site";
import "./GuestCapacity.css";

/** Pale strip under every hero stating the guest limits. */
export default function GuestCapacity() {
  return (
    <div className="guest-capacity">
      <span>
        <strong>Day charters</strong> · {GUEST_LIMITS.day} guests maximum
      </span>
      <span>
        <strong>Overnight trips</strong> · {GUEST_LIMITS.overnight} guests maximum
      </span>
    </div>
  );
}

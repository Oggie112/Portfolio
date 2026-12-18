import { useEffect } from "react";

let activeLockCount = 0;
let overflowBeforeLock = "";

/**
 * Locks body scrolling while `active` is true.
 *
 * Several components can hold a lock at the same time (e.g. the mobile menu
 * opened over the project modal). Scrolling is only restored when the last
 * lock is released, and it is restored to its value from before the first lock.
 */
export function useBodyScrollLock(active: boolean): void {
	useEffect(() => {
		if (!active) return;

		if (activeLockCount === 0) {
			overflowBeforeLock = document.body.style.overflow;
			document.body.style.overflow = "hidden";
		}
		activeLockCount += 1;

		return () => {
			activeLockCount -= 1;
			if (activeLockCount === 0) {
				document.body.style.overflow = overflowBeforeLock;
			}
		};
	}, [active]);
}

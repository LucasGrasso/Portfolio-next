import { useEffect, useRef } from "react";
import styles from './MouseFollower.module.css';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]';
const TEXT_SELECTOR = 'input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"], p, span, h1, h2, h3, h4, h5, h6, li, td, th, small, strong, em, figcaption, blockquote, code, pre';

// Fraction of the remaining distance the ring covers in one 60Hz frame
const RING_EASING = 0.14;
const FRAME_MS = 1000 / 60;

type CursorState = "default" | "text" | "interactive" | "external";

const GLYPHS: Record<CursorState, string> = {
	default: '.',
	text: '|',
	interactive: '☝️',
	external: '↗',
};

const getCursorState = (target: Element | null): CursorState => {
	const interactive = target?.closest(INTERACTIVE_SELECTOR);

	if (interactive) {
		return interactive.matches('a[target="_blank"]') ? "external" : "interactive";
	}

	return target?.closest(TEXT_SELECTOR) ? "text" : "default";
};

const MouseFollower = () => {
	const ringRef = useRef<HTMLDivElement | null>(null);
	const glyphRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const ring = ringRef.current;
		const glyph = glyphRef.current;
		if (!ring || !glyph) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

		let targetX = 0;
		let targetY = 0;
		let ringX = 0;
		let ringY = 0;
		let isVisible = false;
		let frameId = 0;
		let lastFrameTime = 0;
		let swapTimeout = 0;

		const moveTo = (element: HTMLElement, x: number, y: number) => {
			element.style.translate = `${x}px ${y}px`;
		};

		const setVisible = (visible: boolean) => {
			isVisible = visible;
			ring.classList.toggle(styles.visible, visible);
			glyph.classList.toggle(styles.visible, visible);
		};

		// Runs only while the ring is catching up with the pointer
		const animateRing = (time: number) => {
			const elapsed = lastFrameTime ? time - lastFrameTime : FRAME_MS;
			lastFrameTime = time;

			const alpha = reducedMotion.matches ? 1 : 1 - Math.pow(1 - RING_EASING, elapsed / FRAME_MS);
			ringX += (targetX - ringX) * alpha;
			ringY += (targetY - ringY) * alpha;

			const settled = Math.abs(targetX - ringX) < 0.1 && Math.abs(targetY - ringY) < 0.1;
			if (settled) {
				ringX = targetX;
				ringY = targetY;
			}

			moveTo(ring, ringX, ringY);

			if (settled) {
				frameId = 0;
				lastFrameTime = 0;
			} else {
				frameId = window.requestAnimationFrame(animateRing);
			}
		};

		const applyState = (target: Element | null) => {
			const state = getCursorState(target);
			const isInteractive = state === "interactive" || state === "external";

			glyph.classList.toggle(styles.interactive, isInteractive);
			glyph.classList.toggle(styles.pointing, state === "interactive");
			glyph.classList.toggle(styles.text, state === "text");
			ring.classList.toggle(styles.ringInteractive, isInteractive);
			ring.classList.toggle(styles.ringText, state === "text");

			if (glyph.textContent !== GLYPHS[state]) {
				glyph.textContent = GLYPHS[state];
				glyph.classList.add(styles.charSwap);
				window.clearTimeout(swapTimeout);
				swapTimeout = window.setTimeout(() => {
					glyph.classList.remove(styles.charSwap);
				}, 140);
			}
		};

		const handleMove = (e: MouseEvent) => {
			targetX = e.clientX;
			targetY = e.clientY;

			if (!isVisible) {
				ringX = targetX;
				ringY = targetY;
				moveTo(ring, ringX, ringY);
				setVisible(true);
			}

			moveTo(glyph, targetX, targetY);
			applyState(e.target as Element);

			if (!frameId) {
				frameId = window.requestAnimationFrame(animateRing);
			}
		};

		// The content under a still pointer changes while scrolling
		const handleScroll = () => {
			if (isVisible) {
				applyState(document.elementFromPoint(targetX, targetY));
			}
		};

		const handleLeave = () => setVisible(false);
		const handleDown = () => ring.classList.add(styles.ringPressed);
		const handleUp = () => ring.classList.remove(styles.ringPressed);

		window.addEventListener("mousemove", handleMove, { passive: true });
		window.addEventListener("scroll", handleScroll, { passive: true, capture: true });
		window.addEventListener("mousedown", handleDown);
		window.addEventListener("mouseup", handleUp);
		window.addEventListener("blur", handleUp);
		document.documentElement.addEventListener("mouseleave", handleLeave);

		return () => {
			window.removeEventListener("mousemove", handleMove);
			window.removeEventListener("scroll", handleScroll, { capture: true });
			window.removeEventListener("mousedown", handleDown);
			window.removeEventListener("mouseup", handleUp);
			window.removeEventListener("blur", handleUp);
			document.documentElement.removeEventListener("mouseleave", handleLeave);
			window.cancelAnimationFrame(frameId);
			window.clearTimeout(swapTimeout);
		};
	}, []);

	return (
		<>
			<div ref={ringRef} className={styles.cursorRing} aria-hidden="true"></div>
			<div ref={glyphRef} className={styles.cursorGlyph} aria-hidden="true">.</div>
		</>
	);
};

export default MouseFollower;

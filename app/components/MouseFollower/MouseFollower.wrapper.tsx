'use client'

import { useEffect, useState } from "react";
import MouseFollower from "./MouseFollower";

export default function MouseFollowerWrapper() {
	const [hasMouse, setHasMouse] = useState(false);

	useEffect(() => {
		const query = window.matchMedia('(hover: hover) and (pointer: fine)');
		const update = () => setHasMouse(query.matches);

		update();
		query.addEventListener('change', update);

		return () => query.removeEventListener('change', update);
	}, []);

	useEffect(() => {
		if (!hasMouse) {
			return;
		}

		document.body.classList.add('custom-cursor-active');

		return () => {
			document.body.classList.remove('custom-cursor-active');
		};
	}, [hasMouse]);

	return (
		<>
			{hasMouse && <MouseFollower />}
		</>
	)
}
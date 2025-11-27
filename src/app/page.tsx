"use client";

import Panel from "@/ui/Background/Panel";
// import { GridScan } from "@/components/GridScan";
import LiquidEther from "@/components/LiquidEther";
import { useEffect, useState, useRef } from "react";
import {
	Cpu,
	Code,
	Terminal,
	Zap,
	Brain,
	CircuitBoard,
	Sparkles,
	GitBranch,
	Database,
	Network,
	Rocket,
	Binary,
	Boxes,
	Fingerprint,
	Workflow,
	ServerCog,
	BrainCircuit,
	Atom,
	Layers,
	Globe,
	Shield,
	Lock,
} from "lucide-react";

interface FloatingIconProps {
	Icon: any;
	initialX: number;
	initialY: number;
	index: number;
}

const FloatingIcon = ({
	Icon,
	initialX,
	initialY,
	index,
}: FloatingIconProps) => {
	const iconRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!iconRef.current) return;

		const handleMouseMove = (e: MouseEvent) => {
			if (!iconRef.current) return;

			const rect = iconRef.current.getBoundingClientRect();
			const iconCenterX = rect.left + rect.width / 2;
			const iconCenterY = rect.top + rect.height / 2;

			const dx = e.clientX - iconCenterX;
			const dy = e.clientY - iconCenterY;
			const distance = Math.sqrt(dx * dx + dy * dy);

			const maxDistance = 300;
			const force = Math.max(0, 1 - distance / maxDistance);

			if (force > 0.01) {
				const offsetX = -dx * force * 0.8;
				const offsetY = -dy * force * 0.8;
				iconRef.current.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
			} else {
				iconRef.current.style.transform = "translate(0, 0)";
			}
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	return (
		<div
			ref={iconRef}
			className="absolute opacity-25 transition-transform duration-100 ease-out"
			style={{
				left: `${initialX}%`,
				top: `${initialY}%`,
			}}>
			<Icon className="text-green-500" size={48} strokeWidth={1.5} />
		</div>
	);
};

export default function Home() {
	const [showGrid, setShowGrid] = useState(true);
	const scanDuration = 3.0;

	useEffect(() => {
		// Hide the grid after half the scan duration (when it reaches the front)
		const timer = setTimeout(() => {
			setShowGrid(false);
		}, (scanDuration * 1000) / 2);

		return () => clearTimeout(timer);
	}, []);

	return (
		<main className="relative flex min-h-screen flex-col items-center justify-center text-white">
			<Panel />
			{/* <div
				className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
				style={{ opacity: showGrid ? 1 : 0 }}>
				<GridScan
					className=""
					style={{ width: "100%", height: "100%" }}
					linesColor="#22c55e"
					scanColor="#22c55e"
					lineThickness={1.5}
					scanOpacity={0.6}
					gridScale={0.08}
					enablePost={true}
					bloomIntensity={0.3}
					scanDuration={scanDuration}
					scanDelay={0}
					scanDirection="forward"
				/>
			</div> */}
			<div className="absolute inset-0 z-[1]">
				<LiquidEther
					className=""
					style={{ width: "100%", height: "100%" }}
					colors={["#03ff60ff", "#10b981", "#059669"]}
					mouseForce={20}
					cursorSize={100}
					autoDemo={true}
				/>
			</div>

			{/* Floating Tech Icons */}
			<div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
				<FloatingIcon Icon={Cpu} initialX={10} initialY={15} index={0} />
				<FloatingIcon Icon={Code} initialX={85} initialY={20} index={1} />
				<FloatingIcon Icon={Terminal} initialX={15} initialY={70} index={2} />
				<FloatingIcon Icon={Zap} initialX={80} initialY={65} index={3} />
				<FloatingIcon Icon={Brain} initialX={20} initialY={40} index={4} />
				<FloatingIcon
					Icon={CircuitBoard}
					initialX={75}
					initialY={45}
					index={5}
				/>
				<FloatingIcon Icon={Sparkles} initialX={30} initialY={25} index={6} />
				<FloatingIcon Icon={GitBranch} initialX={70} initialY={80} index={7} />
				<FloatingIcon Icon={Database} initialX={25} initialY={85} index={8} />
				<FloatingIcon Icon={Network} initialX={88} initialY={35} index={9} />
				<FloatingIcon Icon={Rocket} initialX={45} initialY={10} index={10} />
				<FloatingIcon Icon={Binary} initialX={92} initialY={55} index={11} />
				<FloatingIcon Icon={Boxes} initialX={5} initialY={45} index={12} />
				<FloatingIcon
					Icon={Fingerprint}
					initialX={55}
					initialY={90}
					index={13}
				/>
				<FloatingIcon Icon={Workflow} initialX={35} initialY={55} index={14} />
				<FloatingIcon Icon={ServerCog} initialX={65} initialY={15} index={15} />
				<FloatingIcon
					Icon={BrainCircuit}
					initialX={12}
					initialY={28}
					index={16}
				/>
				<FloatingIcon Icon={Atom} initialX={82} initialY={88} index={17} />
				<FloatingIcon Icon={Layers} initialX={50} initialY={35} index={18} />
				<FloatingIcon Icon={Globe} initialX={40} initialY={75} index={19} />
				<FloatingIcon Icon={Shield} initialX={60} initialY={60} index={20} />
				<FloatingIcon Icon={Lock} initialX={8} initialY={92} index={21} />
			</div>

			<div className="text-center relative z-10">
				<h1 className="text-5xl font-bold">
					Welcome to <span className="text-green-500">Recurse</span>
				</h1>
				<p className="mt-4 text-xl">The Coding Club of KMIT</p>
			</div>
		</main>
	);
}

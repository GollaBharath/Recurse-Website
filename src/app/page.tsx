"use client";

// import Panel from "@/ui/Background/Panel";
// import { GridScan } from "@/components/GridScan";
import LiquidEther from "@/components/LiquidEther";
import DecryptedText from "@/components/DecryptedText";
import TextType from "@/components/TextType";
import Image from "next/image";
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
	const [showLogo, setShowLogo] = useState(false);
	const scanDuration = 3.0;

	const handleTypingComplete = (sentence: string, index: number) => {
		console.log("Typing complete!", sentence, index);
		// Show logo immediately when typing completes
		setShowLogo(true);
	};

	// Alternative: Show logo after typing animation duration
	useEffect(() => {
		// Calculate typing time: initialDelay + (text.length * typingSpeed)
		const typingTime = 500 + "RECURSE".length * 100;
		const logoTimer = setTimeout(() => {
			console.log("Showing logo after typing time");
			setShowLogo(true);
		}, typingTime + 300);

		return () => clearTimeout(logoTimer);
	}, []);

	useEffect(() => {
		// Hide the grid after half the scan duration (when it reaches the front)
		const timer = setTimeout(() => {
			setShowGrid(false);
		}, (scanDuration * 1000) / 2);

		return () => clearTimeout(timer);
	}, []);

	return (
		<main className="relative flex min-h-screen flex-col items-center justify-start pt-32 text-white">
			{/* <Panel /> */}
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
					colors={["#22c55e", "#10b981", "#059669"]}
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
				{/* Animated Logo */}
				{showLogo && (
					<div className="flex justify-center mb-6 animate-logo-bounce">
						<Image
							src="/logo_green_embedded.svg"
							alt="Recurse Logo"
							width={140}
							height={133}
							loading="eager"
							className="drop-shadow-[0_0_25px_rgba(34,197,94,0.6)]"
						/>
					</div>
				)}
				<h1 className="text-7xl md:text-8xl font-bold mb-6">
					<TextType
						text="RECURSE"
						as="div"
						typingSpeed={100}
						initialDelay={500}
						pauseDuration={2000}
						deletingSpeed={30}
						loop={false}
						showCursor={false}
						hideCursorWhileTyping={false}
						cursorCharacter="|"
						cursorClassName=""
						cursorBlinkDuration={0.5}
						textColors={[]}
						variableSpeed={undefined}
						onSentenceComplete={handleTypingComplete}
						startOnVisible={true}
						reverseMode={false}
						className="text-green-500 recurse-font"
					/>
				</h1>
				{/* <div className="text-xl md:text-2xl text-gray-300 tracking-wide">
					<DecryptedText
						text="The Coding Club of KMIT"
						speed={200}
						sequential={true}
						revealDirection="right"
						animateOn="both"
						className="text-gray-300"
						encryptedClassName="text-gray-500/50"
					/>
				</div> */}
			</div>
		</main>
	);
}

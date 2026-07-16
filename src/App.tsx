import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Play,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Send,
  Sparkles,
  Clipboard,
  FileText,
  GraduationCap,
  ShieldCheck,
  Flame,
  HelpCircle,
  Download,
  School,
  ChevronRight,
  RotateCcw,
  ChevronDown
} from "lucide-react";
import { Message, AlexState } from "./types";
import { SCENARIOS } from "./data/scenarios";

interface CustomDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: { label: string; fullText: string }[];
  placeholder: string;
}

function CustomDropdown({ value, onChange, options, placeholder }: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.fullText === value);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left text-xs p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#002E5D] text-gray-800 flex items-center justify-between gap-2 shadow-xs cursor-pointer min-h-[42px]"
      >
        <span className="block whitespace-normal break-words pr-2 leading-relaxed">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
      </button>

      {isOpen && (
        <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto py-1">
          {options.map((opt, i) => {
            const isSelected = opt.fullText === value;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  onChange(opt.fullText);
                  setIsOpen(false);
                }}
                className={`w-full text-left text-xs px-4 py-3 hover:bg-gray-50 transition-colors flex items-start gap-2 border-b last:border-0 border-gray-100 ${
                  isSelected ? "bg-blue-50/50 text-[#002E5D] font-medium" : "text-gray-700"
                }`}
              >
                <span className="block whitespace-normal break-words leading-relaxed">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function App() {
  // Screen sequence: 'instructions' | 'diagnose' | 'roleplay' | 'report'
  const [screen, setScreen] = useState<"instructions" | "diagnose" | "roleplay" | "report">("instructions");

  // Selected scenario state
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("alex");

  const activeScenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];

  // Phase Choices & Rationales
  const [phase1Skill, setPhase1Skill] = useState("");
  const [phase1Rationale, setPhase1Rationale] = useState("");

  const [phase2Skill, setPhase2Skill] = useState("");
  const [phase2Rationale, setPhase2Rationale] = useState("");

  const [phase3Skill, setPhase3Skill] = useState("");
  const [phase3Rationale, setPhase3Rationale] = useState("");

  // Validation Error
  const [validationError, setValidationError] = useState("");

  // Chat State
  const [messages, setMessages] = useState<Message[]>([]);
  const [alexState, setAlexState] = useState<AlexState>({
    tension: 95,
    bodyLanguage: "Slumped in chair, crossed arms, staring at table",
    phoneStatus: "Anxiously glazing at light-up phone screen",
  });
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Screen 1 -> Screen 2 transition
  const handleProceedToDiagnose = () => {
    // Initialize state with the chosen scenario's parameters
    setAlexState({
      tension: activeScenario.initialTension,
      bodyLanguage: activeScenario.initialBodyLanguage,
      phoneStatus: activeScenario.initialPhoneStatus,
    });
    setScreen("diagnose");
  };

  // Screen 2 -> Screen 3 transition (with strict validation)
  const handleStartRoleplay = () => {
    if (!phase1Skill) {
      setValidationError("Please select an approach for Phase 1.");
      return;
    }
    if (phase1Rationale.trim().length < 15) {
      setValidationError("Please provide a thorough justification for Phase 1 (at least 15 characters).");
      return;
    }

    if (!phase2Skill) {
      setValidationError("Please select a processing tool for Phase 2.");
      return;
    }
    if (phase2Rationale.trim().length < 15) {
      setValidationError("Please provide a thorough justification for Phase 2 (at least 15 characters).");
      return;
    }

    if (!phase3Skill) {
      setValidationError("Please select a conversational domain for Phase 3.");
      return;
    }
    if (phase3Rationale.trim().length < 15) {
      setValidationError("Please provide a thorough justification for Phase 3 (at least 15 characters).");
      return;
    }

    setValidationError("");
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages([
      {
        role: "assistant",
        content: activeScenario.initialMessage,
        alex_tension: activeScenario.initialTension,
        explanation: `${activeScenario.partnerName} is highly reactive and defensive. They are showing defensive traits that require precise application of social competency tools.`,
        timestamp,
      },
    ]);
    setScreen("roleplay");
  };

  // Submit standard chat messages to Alex Simulation
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userText = inputText;
    setInputText("");
    setLoading(true);

    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const updatedMessages: Message[] = [
      ...messages,
      {
        role: "user",
        content: userText,
        timestamp,
      },
    ];
    setMessages(updatedMessages);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          currentTension: alexState.tension,
          scenarioId: selectedScenarioId,
        }),
      });

      if (!response.ok) {
        throw new Error("Simulation server connection lost.");
      }

      const data = await response.json();

      setAlexState({
        tension: data.alex_tension ?? 50,
        bodyLanguage: data.alex_body_language || "Listening to you attentively.",
        phoneStatus: data.alex_phone_status || "Focused on the conversation.",
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          skills_detected: data.skills_detected,
          alex_tension: data.alex_tension,
          explanation: data.explanation,
          timestamp,
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `*(${activeScenario.partnerName} rubs their temples in frustration)* "Look, I think there is a connection issue with our communication, or my stress is getting the best of me. Let's try again."`,
          timestamp,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Trigger ending the scenario and immediate report generation
  const handleEndScenario = () => {
    setScreen("report");
  };

  // Restart the exam
  const handleResetExam = () => {
    setScreen("instructions");
    setPhase1Skill("");
    setPhase1Rationale("");
    setPhase2Skill("");
    setPhase2Rationale("");
    setPhase3Skill("");
    setPhase3Rationale("");
    setMessages([]);
    setAlexState({
      tension: activeScenario.initialTension,
      bodyLanguage: activeScenario.initialBodyLanguage,
      phoneStatus: activeScenario.initialPhoneStatus,
    });
    setInputText("");
    setValidationError("");
  };

  // Build TXT file for students to upload on Canvas
  const handleDownloadReport = () => {
    const dateStr = new Date().toLocaleString();
    const transcriptStr = messages
      .map(
          (msg) =>
            `[${msg.timestamp}] ${msg.role === "user" ? "YOU" : activeScenario.partnerName.toUpperCase()}:\n${msg.content}\n`
      )
      .join("\n");

    const reportText = `==================================================
BYU-IDAHO SOC 202: ${activeScenario.title.toUpperCase()} EXAM REPORT
==================================================
Completed: ${dateStr}
Module: ${activeScenario.focus}
Status: Finalized Transcript Package

--------------------------------------------------
PART 1: DIAGNOSTIC CHOICES & RATIONALES
--------------------------------------------------
PHASE 1: ${activeScenario.phase1Title}
Selected Tool: ${phase1Skill}
Your Rationale:
${phase1Rationale}

PHASE 2: ${activeScenario.phase2Title}
Selected Tool: ${phase2Skill}
Your Rationale:
${phase2Rationale}

PHASE 3: ${activeScenario.phase3Title}
Selected Domain: ${phase3Skill}
Your Rationale:
${phase3Rationale}

--------------------------------------------------
PART 2: INTERACTION DIALOGUE TRANSCRIPT
--------------------------------------------------
${transcriptStr}

==================================================
End of Report - Downloaded for Canvas Submission
==================================================`;

    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `BYUI_SOC202_${activeScenario.partnerName}_Exam_Submission.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // After downloading, automatically reset the exam state and return to main menu
    handleResetExam();
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col font-sans text-[#111827]" id="app-root">
      {/* Dynamic Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-[#002E5D] px-2.5 py-1.5 rounded flex items-center justify-center text-white font-bold text-xs tracking-widest">
            BYUI
          </div>
          <div>
            <h1 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              SOC 202: Social Competency Exam
            </h1>
            <p className="text-base md:text-lg font-bold text-gray-900">
              {screen === "instructions" && "Instructions"}
              {screen === "diagnose" && `${activeScenario.title}: Diagnose & Plan`}
              {screen === "roleplay" && `Roleplay with ${activeScenario.partnerName}`}
              {screen === "report" && `${activeScenario.partnerName} Assessment: Final Report`}
            </p>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* SCREEN 1: INSTRUCTIONS */}
        {screen === "instructions" && (
          <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-12 flex flex-col justify-center">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-[#002E5D] p-8 text-white relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-y-12 translate-x-12">
                  <GraduationCap className="w-96 h-96" />
                </div>
                <span className="bg-white/10 text-white/95 font-semibold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border border-white/20">
                  BYU-Idaho Sociology Department
                </span>
                <h2 className="font-semibold text-2xl md:text-3xl tracking-tight mt-3">
                  Social Competency Roleplay Assessment
                </h2>
                <p className="text-gray-200 text-sm mt-2 max-w-2xl leading-relaxed">
                  Welcome to your SOC 202 final skills assessment! This exam is how you will demonstrate your social competency by choosing and applying the various skills we have learned this semester in challenging, realistic settings. Please read the Exam Flow & Instructions before choosing an exam module below to begin.
                </p>
              </div>

              <div className="p-8 space-y-8">
                {/* AI Metaphor Callout */}
                <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-4 flex gap-3 shadow-xs">
                  <Sparkles className="w-5 h-5 text-[#002E5D] shrink-0 mt-0.5 animate-pulse" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-[#002E5D] uppercase tracking-wider">A Note on Our Use of AI</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Please remember that AI is not a substitute for real human interaction, and this simulation is not trying to perfectly replicate a real person. Think of this AI persona like a baseball pitching machine. It isn't a real pitcher, but it gives you a chance to take some practice swings and hone your mechanics before you step up to the plate in reality. We want to practice these skills here before the weight of a real relationship is resting on your shoulders.
                    </p>
                  </div>
                </div>

                {/* Exam Phases */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-sans">Exam Flow & Instructions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-100 space-y-2">
                      <div className="w-7 h-7 rounded-full bg-[#002E5D]/10 flex items-center justify-center text-[#002E5D] font-bold text-xs">
                        1
                      </div>
                      <h4 className="font-bold text-sm text-gray-800">Review & Plan</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Read the provided scenario carefully to diagnose the situation. Select your social competency tools from the drop-down menus and write a brief (2-3 sentence) explanation for why you chose each approach.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-100 space-y-2">
                      <div className="w-7 h-7 rounded-full bg-[#002E5D]/10 flex items-center justify-center text-[#002E5D] font-bold text-xs">
                        2
                      </div>
                      <h4 className="font-bold text-sm text-gray-800">Live Interaction</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Enter the chat and roleplay the conversation with your AI peer, doing your best to naturally apply the tools you just selected. When the conversation reaches a natural stopping point, feel free to end the scenario.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-100 space-y-2">
                      <div className="w-7 h-7 rounded-full bg-[#002E5D]/10 flex items-center justify-center text-[#002E5D] font-bold text-xs">
                        3
                      </div>
                      <h4 className="font-bold text-sm text-gray-800">Canvas Report</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Once the scenario ends, the program will automatically generate a complete report of your gameplan and chat transcript. Download or copy this document and upload it to the corresponding Final Exam assignment in Canvas.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Module Selection */}
                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Choose Your Exam Module</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {SCENARIOS.map((scenario) => {
                      const isSelected = selectedScenarioId === scenario.id;
                      return (
                        <div
                          key={scenario.id}
                          onClick={() => setSelectedScenarioId(scenario.id)}
                          className={`p-5 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "border-[#002E5D] bg-blue-50/25 shadow-md"
                              : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-xs"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              {/* Part badge removed as requested */}
                              <div />
                              {isSelected && <CheckCircle2 className="w-4 h-4 text-[#002E5D]" />}
                            </div>
                            <h4 className="font-bold text-sm text-gray-900 mb-1">
                              {scenario.id === "alex" ? "Part 1: " : scenario.id === "jordan" ? "Part 2: " : "Part 3: "}
                              {scenario.focus.split(" - ")[1] || scenario.focus}
                            </h4>
                            <p className="text-xs font-medium text-[#002E5D] mb-2">{scenario.title}</p>
                            <p className="text-[11px] text-gray-500 leading-relaxed mb-4">
                              {scenario.id === "alex" && "Help a stressed and defensive project partner open up about their fears of inadequacy without slipping into logistics."}
                              {scenario.id === "jordan" && "Support a grieving roommate who is operating out of emotional avoidance after a sudden, unexpected family loss."}
                              {scenario.id === "taylor" && "Support a highly motivated roommate who is experiencing intense pressure, exhaustion, and rigid perfectionism while finalizing an internship portfolio."}
                            </p>
                          </div>
                          <div className="text-[11px] font-semibold text-gray-700 bg-gray-100/50 p-2 rounded text-center">
                            AI Roleplay Partner: {scenario.partnerName}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex justify-end">
                  <button
                    onClick={handleProceedToDiagnose}
                    className="w-full sm:w-auto px-6 py-3 bg-[#002E5D] hover:bg-[#002E5D]/90 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm animate-pulse hover:animate-none"
                  >
                    Begin {activeScenario.partnerName} Module
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* SCREEN 2: DIAGNOSE & PLAN */}
        {screen === "diagnose" && (
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 overflow-y-auto lg:overflow-hidden">
            {/* Left Box: Scenario Presentation */}
            <section className="lg:col-span-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-0 overflow-y-auto p-6 space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#002E5D] bg-[#002E5D]/5 px-2.5 py-1 rounded">
                  Incident Reading
                </span>
                <h2 className="font-bold text-lg md:text-xl text-gray-900 mt-2">
                  {activeScenario.title}
                </h2>
                <p className="text-xs text-gray-400 mt-0.5 uppercase tracking-wider">
                  {activeScenario.focus}
                </p>
              </div>

              <div className="space-y-4 text-xs leading-relaxed text-gray-700">
                <div className="border-l-2 border-[#002E5D] pl-3 py-1 bg-gray-50">
                  <strong className="block text-[#002E5D] text-[10px] uppercase tracking-wider">The Setting</strong>
                  {activeScenario.setting}
                </div>

                <div className="border-l-2 border-[#002E5D] pl-3 py-1 bg-gray-50">
                  <strong className="block text-[#002E5D] text-[10px] uppercase tracking-wider">The Incident</strong>
                  {activeScenario.incident}
                </div>

                <div className="border-l-2 border-[#002E5D] pl-3 py-1 bg-gray-50">
                  <strong className="block text-[#002E5D] text-[10px] uppercase tracking-wider">The Nonverbal Cues</strong>
                  {activeScenario.nonverbalCues}
                </div>

                <div className="border-l-2 border-[#002E5D] pl-3 py-1 bg-gray-50">
                  <strong className="block text-[#002E5D] text-[10px] uppercase tracking-wider">{activeScenario.partnerName}'s Outburst</strong>
                  <div className="italic text-gray-800 mt-2 font-serif text-[13px] bg-white p-3 rounded border border-gray-150">
                    &ldquo;{activeScenario.outburst}&rdquo;
                  </div>
                  <p className="mt-2 font-medium">
                    {selectedScenarioId === "alex" && "Alex crosses their arms tighter, looks away from you, and waits for your response."}
                    {selectedScenarioId === "jordan" && "Jordan closes their binder, forces a tight smile, and waits for your response."}
                    {selectedScenarioId === "taylor" && "Taylor goes back to typing furiously, clearly stressed but highly motivated by the work itself."}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-gray-100 bg-blue-50/50 p-4 rounded-lg">
                <h4 className="font-bold text-xs text-blue-900 mb-1 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Your Task: Diagnose & Plan
                </h4>
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  {selectedScenarioId === "taylor" ? (
                    "Before you interact with Taylor, you must diagnose the situation and build your communication strategy using the tools from Part 3 of our course. Review the interaction above and build your Gameplan."
                  ) : (
                    `Before you talk to ${activeScenario.partnerName}, analyze their body language and words. Which tools from your binder will you deploy to create safety, de-escalate tension, and match the correct conversational domain?`
                  )}
                </p>
              </div>
            </section>

            {/* Right Box: Setup Form */}
            <section className="lg:col-span-7 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-0 overflow-y-auto p-6">
              <div className="mb-6">
                <h2 className="font-bold text-lg text-gray-900">Formulate Your Strategy Plan</h2>
                <p className="text-xs text-gray-500">
                  Select your targeted communication tools and provide academic justifications.
                </p>
              </div>

              {validationError && (
                <div className="mb-6 p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="space-y-6 flex-1">
                {/* Phase 1 */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600">
                    Phase 1: {activeScenario.phase1Title}
                  </label>
                  <p className="text-[11px] text-gray-500">
                    Prompt: {activeScenario.phase1Prompt}
                  </p>
                  <CustomDropdown
                    value={phase1Skill}
                    onChange={setPhase1Skill}
                    options={activeScenario.phase1Options}
                    placeholder={selectedScenarioId === "taylor" ? "-- Select a Mindset --" : "-- Select a Tool --"}
                  />
                  <textarea
                    rows={2}
                    value={phase1Rationale}
                    onChange={(e) => setPhase1Rationale(e.target.value)}
                    placeholder={
                      selectedScenarioId === "taylor"
                        ? "Write 2-3 sentences justifying why this mindset is the most socially competent approach to Taylor's reaction..."
                        : "Write 2-3 sentences justifying why this first move is the most socially competent approach..."
                    }
                    className="w-full text-xs p-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#002E5D] text-gray-800 leading-relaxed resize-none"
                  />
                </div>

                {/* Phase 2 */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600">
                    Phase 2: {activeScenario.phase2Title}
                  </label>
                  <p className="text-[11px] text-gray-500">
                    Prompt: {activeScenario.phase2Prompt}
                  </p>
                  <CustomDropdown
                    value={phase2Skill}
                    onChange={setPhase2Skill}
                    options={activeScenario.phase2Options}
                    placeholder={selectedScenarioId === "taylor" ? "-- Select a Conversational Pivot --" : "-- Select a Tool --"}
                  />
                  <textarea
                    rows={2}
                    value={phase2Rationale}
                    onChange={(e) => setPhase2Rationale(e.target.value)}
                    placeholder={
                      selectedScenarioId === "taylor"
                        ? "Write 2-3 sentences explaining why this conversational pivot is the best way to verbally engage Taylor..."
                        : "Write 2-3 sentences explaining how this tool will help de-escalate the tension or clarify their actual problem..."
                    }
                    className="w-full text-xs p-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#002E5D] text-gray-800 leading-relaxed resize-none"
                  />
                </div>

                {/* Phase 3 */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600">
                    Phase 3: {activeScenario.phase3Title}
                  </label>
                  <p className="text-[11px] text-gray-500">
                    Prompt: {activeScenario.phase3Prompt}
                  </p>
                  <CustomDropdown
                    value={phase3Skill}
                    onChange={setPhase3Skill}
                    options={activeScenario.phase3Options}
                    placeholder={
                      selectedScenarioId === "alex"
                        ? "-- Select a Domain --"
                        : selectedScenarioId === "jordan"
                        ? "-- Select an Excavation Technique --"
                        : "-- Select an Active Validation --"
                    }
                  />
                  <textarea
                    rows={2}
                    value={phase3Rationale}
                    onChange={(e) => setPhase3Rationale(e.target.value)}
                    placeholder={
                      selectedScenarioId === "alex"
                        ? "Write 2-3 sentences justifying why choosing this domain avoids a 'mismatch' (like using a hammer when a wrench is needed) for this specific moment..."
                        : selectedScenarioId === "jordan"
                        ? "Write 2-3 sentences justifying why this excavation technique is the most appropriate way to facilitate their grieving process..."
                        : "Write 2-3 sentences justifying your active communication choice to validate Taylor's strengths..."
                    }
                    className="w-full text-xs p-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#002E5D] text-gray-800 leading-relaxed resize-none"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end mt-4">
                <button
                  onClick={handleStartRoleplay}
                  className="w-full sm:w-auto px-6 py-3 bg-[#002E5D] hover:bg-[#002E5D]/90 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  Submit & Lock Gameplan
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </main>
        )}

        {/* SCREEN 3: ROLEPLAY */}
        {screen === "roleplay" && (
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 overflow-hidden">
            {/* Left Sidebar: locked gameplan */}
            <section className="lg:col-span-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-0 overflow-hidden">
              <div className="border-b border-gray-200 bg-gray-50/70 p-4 shrink-0 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#002E5D]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#002E5D]">
                  Locked Strategy Plan
                </h3>
              </div>

              <div className="flex-1 p-5 overflow-y-auto min-h-0 bg-gray-50/50 space-y-4">
                <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-1.5 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-[#002E5D] font-bold">
                    {activeScenario.phase1Title}
                  </span>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">
                    {phase1Skill.split(":")[0]}
                  </p>
                  <p className="text-[11px] text-gray-500 italic bg-gray-50 p-2 rounded">
                    &ldquo;{phase1Rationale}&rdquo;
                  </p>
                </div>

                <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-1.5 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-[#002E5D] font-bold">
                    {activeScenario.phase2Title}
                  </span>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">
                    {phase2Skill.split(":")[0]}
                  </p>
                  <p className="text-[11px] text-gray-500 italic bg-gray-50 p-2 rounded">
                    &ldquo;{phase2Rationale}&rdquo;
                  </p>
                </div>

                <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-1.5 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-[#002E5D] font-bold">
                    {activeScenario.phase3Title}
                  </span>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">
                    {phase3Skill.split(":")[0]}
                  </p>
                  <p className="text-[11px] text-gray-500 italic bg-gray-50 p-2 rounded">
                    &ldquo;{phase3Rationale}&rdquo;
                  </p>
                </div>
              </div>
            </section>

            {/* Right: Active Dialogue and Qualitative Nonverbal Cue Panel */}
            <section className="lg:col-span-7 flex flex-col gap-4 min-h-0">
              {/* Qualitative Nonverbal Cues Panel */}
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 shrink-0">
                <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-[#002E5D] font-extrabold text-sm shrink-0">
                  {activeScenario.partnerName.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-xs uppercase tracking-wider">
                    Roleplay Partner: {activeScenario.partnerName}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-50 border border-amber-100 text-[10px] text-amber-800 font-medium">
                      <strong>Posture:</strong> {alexState.bodyLanguage}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-50 border border-blue-100 text-[10px] text-[#002E5D] font-medium">
                      <strong>Focus:</strong> {alexState.phoneStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Chat Log View */}
              <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-0 overflow-hidden">
                <div className="px-4 py-2 bg-blue-50 border-b border-gray-100 flex items-center justify-between text-[11px] text-blue-800 shrink-0">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span><strong>Pro-Tip:</strong> Preface physical/situational actions with an asterisk (e.g., <em>*put laptop away*</em>)</span>
                  </span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/30">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full border flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${
                          msg.role === "user" ? "bg-blue-50 text-[#002E5D] border-blue-100" : "bg-white text-gray-500 border-gray-200"
                        }`}
                      >
                        {msg.role === "user" ? "ME" : activeScenario.partnerName.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="flex flex-col space-y-1">
                        <div
                          className={`p-3.5 rounded-xl text-xs leading-relaxed shadow-sm ${
                            msg.role === "user"
                              ? "bg-[#002E5D] text-white rounded-tr-none"
                              : "bg-white text-gray-800 border border-gray-150 rounded-tl-none"
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-[9px] text-gray-400 px-1">{msg.timestamp}</span>
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex gap-3 max-w-[85%] mr-auto items-center">
                      <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 text-xs font-bold">
                        {activeScenario.partnerName.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="bg-white text-gray-500 text-xs py-2 px-4 rounded-xl flex items-center gap-2 border border-gray-200 shadow-sm">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#002E5D]" />
                        <span className="text-[11px] text-gray-400 italic">{activeScenario.partnerName} is writing...</span>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Send Message Form & End Scenario Footer */}
                <div className="p-3 bg-white border-t border-gray-200 flex flex-col gap-3 shrink-0">
                  <form
                    onSubmit={handleSendMessage}
                    className="flex gap-2 items-end"
                  >
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          if (inputText.trim() && !loading) {
                            handleSendMessage();
                          }
                        }
                      }}
                      rows={2}
                      placeholder="Type response, or actions starting with * (e.g. *put my laptop away*)..."
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-[#002E5D] transition-all resize-none overflow-y-auto max-h-32"
                      disabled={loading}
                    />
                    <button
                      type="submit"
                      className="p-3 bg-[#002E5D] hover:bg-[#002E5D]/90 text-white rounded-lg transition-colors shrink-0 cursor-pointer shadow-sm disabled:opacity-40 h-[44px] w-[44px] flex items-center justify-center"
                      disabled={!inputText.trim() || loading}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                  <div className="flex justify-end items-center text-[11px] pt-1 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={handleEndScenario}
                      className="px-4 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold uppercase rounded border border-red-200 transition-colors cursor-pointer text-[10px]"
                    >
                      End Scenario & Submit
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </main>
        )}

        {/* SCREEN 4: CANVAS REPORT */}
        {screen === "report" && (
          <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8 space-y-6 overflow-y-auto">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-[#002E5D] p-8 text-white relative overflow-hidden text-center">
                <span className="bg-white/10 text-white/95 font-semibold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border border-white/20">
                  Canvas Submission Package Ready
                </span>
                <h2 className="font-semibold text-2xl md:text-3xl mt-4">Exam Completed Successfully</h2>
                <p className="text-gray-200 text-xs mt-1">
                  Department of Sociology • BYU-Idaho • Social Competency Lab
                </p>
              </div>

              {/* Strategy plan review */}
              <div className="p-6 md:p-8 space-y-6 border-b border-gray-200 bg-gray-50/50">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#002E5D]">
                  Locked Strategy Plan Review
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-white rounded-lg border border-gray-200 space-y-1.5 shadow-xs">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
                      {activeScenario.phase1Title}
                    </span>
                    <p className="text-xs font-semibold text-gray-800">{phase1Skill.split(":")[0]}</p>
                    <p className="text-[11px] text-gray-500 italic mt-1">&ldquo;{phase1Rationale}&rdquo;</p>
                  </div>

                  <div className="p-4 bg-white rounded-lg border border-gray-200 space-y-1.5 shadow-xs">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
                      {activeScenario.phase2Title}
                    </span>
                    <p className="text-xs font-semibold text-gray-800">{phase2Skill.split(":")[0]}</p>
                    <p className="text-[11px] text-gray-500 italic mt-1">&ldquo;{phase2Rationale}&rdquo;</p>
                  </div>

                  <div className="p-4 bg-white rounded-lg border border-gray-200 space-y-1.5 shadow-xs">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
                      {activeScenario.phase3Title}
                    </span>
                    <p className="text-xs font-semibold text-gray-800">{phase3Skill.split(":")[0]}</p>
                    <p className="text-[11px] text-gray-500 italic mt-1">&ldquo;{phase3Rationale}&rdquo;</p>
                  </div>
                </div>
              </div>

              {/* Scrollable Dialogue Transcript */}
              <div className="p-6 md:p-8 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#002E5D]">
                  Dialogue Interaction Transcript
                </h3>
                <div className="bg-gray-900 text-gray-100 font-mono text-[10px] p-4 rounded-lg overflow-x-auto max-h-[300px] overflow-y-auto leading-relaxed border border-gray-800 select-all whitespace-pre-wrap">
                  {messages.map((msg, index) => (
                    <div key={index} className="mb-4 last:mb-0">
                      <span className="text-gray-400 font-semibold uppercase tracking-wider">
                        {msg.role === "user" ? "ME" : activeScenario.partnerName.toUpperCase()} ({msg.timestamp}):
                      </span>
                      <p className="text-white mt-1 pl-3 border-l border-gray-700">{msg.content}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-gray-400">
                  Tip: You can select the text in the box above to copy-paste or click the button below to download the package directly.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-gray-500 justify-center md:justify-start">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Interactive assessment finalized • Ready for Canvas submission</span>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
                  <button
                    onClick={handleResetExam}
                    className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-gray-800 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Restart Exam
                  </button>
                  <button
                    onClick={handleDownloadReport}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#002E5D] hover:bg-[#002E5D]/90 text-white rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer text-center"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" /> Download for Canvas & Continue to Next Part
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 text-center py-4 text-[11px] text-gray-400 shrink-0">
        <p>© 2026 Brigham Young University-Idaho • Department of Sociology • All rights reserved</p>
      </footer>
    </div>
  );
}

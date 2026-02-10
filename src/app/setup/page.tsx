'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
    Pencil,
    Briefcase,
    FolderOpen,
    User,
    Building2,
    ArrowRight,
    ArrowLeft,
    Check,
    Sparkles
} from 'lucide-react';
import { useAppStore, DesignTheme, WorkspaceType } from '@/stores/app-store';

type Step = 'theme' | 'folder' | 'workspace' | 'complete';

export default function SetupPage() {
    const router = useRouter();
    const completeSetup = useAppStore((state) => state.completeSetup);

    const [currentStep, setCurrentStep] = useState<Step>('theme');
    const [selectedTheme, setSelectedTheme] = useState<DesignTheme>('sketch');
    const [dataFolder, setDataFolder] = useState('~/Documents/AISTMP');
    const [workspaceName, setWorkspaceName] = useState('');
    const [workspaceType, setWorkspaceType] = useState<WorkspaceType>('individual');

    const steps: Step[] = ['theme', 'folder', 'workspace', 'complete'];
    const currentStepIndex = steps.indexOf(currentStep);

    const handleNext = () => {
        const nextIndex = currentStepIndex + 1;
        if (nextIndex < steps.length) {
            setCurrentStep(steps[nextIndex]);
        }
    };

    const handleBack = () => {
        const prevIndex = currentStepIndex - 1;
        if (prevIndex >= 0) {
            setCurrentStep(steps[prevIndex]);
        }
    };

    const handleComplete = () => {
        completeSetup(
            dataFolder,
            selectedTheme,
            { name: workspaceName || 'My Workspace', type: workspaceType }
        );
        router.push('/dashboard');
    };

    const isSwiss = selectedTheme === 'swiss';

    // Theme-specific styles
    const containerStyles = isSwiss
        ? 'min-h-screen bg-white flex items-center justify-center p-8'
        : 'min-h-screen bg-[#fdfbf7] flex items-center justify-center p-8';

    const cardStyles = isSwiss
        ? 'w-full max-w-2xl bg-[#F2F2F2] border-4 border-black p-8'
        : 'w-full max-w-2xl bg-white border-2 border-[#2d2d2d] p-8 shadow-[4px_4px_0px_0px_#2d2d2d]';

    const buttonPrimary = isSwiss
        ? 'px-6 py-3 bg-[#FF3000] text-white font-bold uppercase tracking-wider border-2 border-black hover:bg-black hover:text-white flex items-center gap-2'
        : 'px-6 py-3 bg-[#2d5da1] text-white font-bold border-2 border-[#2d2d2d] shadow-[3px_3px_0px_0px_#2d2d2d] hover:shadow-[1px_1px_0px_0px_#2d2d2d] hover:translate-x-0.5 hover:translate-y-0.5 flex items-center gap-2';

    const buttonSecondary = isSwiss
        ? 'px-6 py-3 bg-white text-black font-bold uppercase tracking-wider border-2 border-black hover:bg-[#F2F2F2] flex items-center gap-2'
        : 'px-6 py-3 bg-white text-[#2d2d2d] font-bold border-2 border-[#2d2d2d] shadow-[3px_3px_0px_0px_#2d2d2d] hover:shadow-[1px_1px_0px_0px_#2d2d2d] hover:translate-x-0.5 hover:translate-y-0.5 flex items-center gap-2';

    return (
        <div className={containerStyles} style={isSwiss ? {} : {
            backgroundImage: 'radial-gradient(circle, #d4d4d4 1px, transparent 1px)',
            backgroundSize: '20px 20px'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cardStyles}
                style={isSwiss ? {} : { borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px' }}
            >
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between mb-2">
                        {steps.map((step, index) => (
                            <div
                                key={step}
                                className={`w-8 h-8 flex items-center justify-center border-2 ${isSwiss ? 'border-black' : 'border-[#2d2d2d]'
                                    } ${index <= currentStepIndex
                                        ? isSwiss ? 'bg-[#FF3000] text-white' : 'bg-[#2d5da1] text-white'
                                        : 'bg-white'
                                    } ${isSwiss ? '' : 'rounded-full'}`}
                            >
                                {index < currentStepIndex ? <Check size={16} /> : index + 1}
                            </div>
                        ))}
                    </div>
                    <div className={`h-1 ${isSwiss ? 'bg-black' : 'bg-[#2d2d2d]/20'}`}>
                        <div
                            className={`h-full transition-all ${isSwiss ? 'bg-[#FF3000]' : 'bg-[#2d5da1]'}`}
                            style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                        />
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {/* Step 1: Theme Selection */}
                    {currentStep === 'theme' && (
                        <motion.div
                            key="theme"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="text-center">
                                <h1 className={`text-3xl mb-2 ${isSwiss ? 'font-bold uppercase tracking-tight' : 'font-[Kalam]'}`}>
                                    {isSwiss ? 'CHOOSE YOUR STYLE' : 'Choose Your Style ✨'}
                                </h1>
                                <p className={`opacity-60 ${isSwiss ? 'uppercase tracking-wider text-sm' : ''}`}>
                                    Select a design theme for your workspace
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Sketch Theme Card */}
                                <button
                                    onClick={() => setSelectedTheme('sketch')}
                                    className={`p-6 border-2 text-left transition-all ${selectedTheme === 'sketch'
                                            ? 'border-[#2d5da1] bg-[#fff9c4] shadow-[4px_4px_0px_0px_#2d5da1]'
                                            : 'border-[#2d2d2d] bg-white hover:bg-[#fdfbf7]'
                                        }`}
                                    style={{ borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px' }}
                                >
                                    <div className="w-12 h-12 bg-[#ff4d4d] border-2 border-[#2d2d2d] rounded-full flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#2d2d2d]">
                                        <Pencil size={24} className="text-white" />
                                    </div>
                                    <h3 className="font-[Kalam] text-xl mb-1">Sketch</h3>
                                    <p className="text-sm opacity-60 font-[Patrick_Hand]">
                                        Handwritten, playful, creative vibes
                                    </p>
                                </button>

                                {/* Swiss Theme Card */}
                                <button
                                    onClick={() => setSelectedTheme('swiss')}
                                    className={`p-6 border-2 text-left transition-all ${selectedTheme === 'swiss'
                                            ? 'border-[#FF3000] bg-[#F2F2F2]'
                                            : 'border-black bg-white hover:bg-[#F2F2F2]'
                                        }`}
                                >
                                    <div className="w-12 h-12 bg-[#FF3000] border-2 border-black flex items-center justify-center mb-4">
                                        <Briefcase size={24} className="text-white" />
                                    </div>
                                    <h3 className="font-bold uppercase tracking-tight text-xl mb-1">SWISS</h3>
                                    <p className="text-sm opacity-60 uppercase tracking-wider text-xs">
                                        Minimal, precise, brutalist design
                                    </p>
                                </button>
                            </div>

                            <div className="flex justify-end">
                                <button onClick={handleNext} className={buttonPrimary}>
                                    Continue <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 2: Data Folder */}
                    {currentStep === 'folder' && (
                        <motion.div
                            key="folder"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="text-center">
                                <h1 className={`text-3xl mb-2 ${isSwiss ? 'font-bold uppercase tracking-tight' : 'font-[Kalam]'}`}>
                                    {isSwiss ? 'DATA LOCATION' : 'Where to Store Data? 📁'}
                                </h1>
                                <p className={`opacity-60 ${isSwiss ? 'uppercase tracking-wider text-sm' : ''}`}>
                                    Choose a folder for your workspace data
                                </p>
                            </div>

                            <div className={`p-4 border-2 ${isSwiss ? 'border-black bg-white' : 'border-[#2d2d2d] bg-[#fdfbf7]'} ${isSwiss ? '' : 'rounded-lg'}`}>
                                <div className="flex items-center gap-3 mb-3">
                                    <FolderOpen size={24} className={isSwiss ? 'text-[#FF3000]' : 'text-[#2d5da1]'} />
                                    <span className={isSwiss ? 'font-bold uppercase tracking-wider text-sm' : 'font-bold'}>
                                        Data Folder
                                    </span>
                                </div>
                                <input
                                    type="text"
                                    value={dataFolder}
                                    onChange={(e) => setDataFolder(e.target.value)}
                                    className={`w-full p-3 border-2 ${isSwiss
                                            ? 'border-black bg-white focus:border-[#FF3000] font-mono'
                                            : 'border-[#2d2d2d] bg-white focus:border-[#2d5da1] rounded-lg'
                                        } outline-none`}
                                    placeholder="~/Documents/AISTMP"
                                />
                                <p className={`mt-2 text-sm opacity-50 ${isSwiss ? 'uppercase tracking-wider text-xs' : ''}`}>
                                    All your workspace data will be stored here locally
                                </p>
                            </div>

                            <div className="flex justify-between">
                                <button onClick={handleBack} className={buttonSecondary}>
                                    <ArrowLeft size={18} /> Back
                                </button>
                                <button onClick={handleNext} className={buttonPrimary}>
                                    Continue <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 3: Create Workspace */}
                    {currentStep === 'workspace' && (
                        <motion.div
                            key="workspace"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="text-center">
                                <h1 className={`text-3xl mb-2 ${isSwiss ? 'font-bold uppercase tracking-tight' : 'font-[Kalam]'}`}>
                                    {isSwiss ? 'CREATE WORKSPACE' : 'Create Your Workspace 🚀'}
                                </h1>
                                <p className={`opacity-60 ${isSwiss ? 'uppercase tracking-wider text-sm' : ''}`}>
                                    Set up your first workspace
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className={`block mb-2 ${isSwiss ? 'font-bold uppercase tracking-wider text-sm' : 'font-bold'}`}>
                                        Workspace Name
                                    </label>
                                    <input
                                        type="text"
                                        value={workspaceName}
                                        onChange={(e) => setWorkspaceName(e.target.value)}
                                        className={`w-full p-3 border-2 ${isSwiss
                                                ? 'border-black bg-white focus:border-[#FF3000]'
                                                : 'border-[#2d2d2d] bg-white focus:border-[#2d5da1] rounded-lg'
                                            } outline-none`}
                                        placeholder={isSwiss ? 'MY WORKSPACE' : 'My Creative Studio'}
                                    />
                                </div>

                                <div>
                                    <label className={`block mb-2 ${isSwiss ? 'font-bold uppercase tracking-wider text-sm' : 'font-bold'}`}>
                                        Workspace Type
                                    </label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            onClick={() => setWorkspaceType('individual')}
                                            className={`p-4 border-2 text-left ${workspaceType === 'individual'
                                                    ? isSwiss ? 'border-[#FF3000] bg-[#F2F2F2]' : 'border-[#2d5da1] bg-[#fff9c4]'
                                                    : isSwiss ? 'border-black bg-white' : 'border-[#2d2d2d] bg-white'
                                                } ${isSwiss ? '' : 'rounded-lg'}`}
                                        >
                                            <User size={24} className={isSwiss ? '' : 'text-[#2d5da1]'} />
                                            <h4 className={`mt-2 ${isSwiss ? 'font-bold uppercase tracking-tight' : 'font-bold'}`}>
                                                {isSwiss ? 'INDIVIDUAL' : 'Individual'}
                                            </h4>
                                            <p className={`text-sm opacity-60 ${isSwiss ? 'uppercase tracking-wider text-xs' : ''}`}>
                                                Personal use, 10 tools
                                            </p>
                                        </button>

                                        <button
                                            onClick={() => setWorkspaceType('business')}
                                            className={`p-4 border-2 text-left ${workspaceType === 'business'
                                                    ? isSwiss ? 'border-[#FF3000] bg-[#F2F2F2]' : 'border-[#2d5da1] bg-[#fff9c4]'
                                                    : isSwiss ? 'border-black bg-white' : 'border-[#2d2d2d] bg-white'
                                                } ${isSwiss ? '' : 'rounded-lg'}`}
                                        >
                                            <Building2 size={24} className={isSwiss ? '' : 'text-[#2d5da1]'} />
                                            <h4 className={`mt-2 ${isSwiss ? 'font-bold uppercase tracking-tight' : 'font-bold'}`}>
                                                {isSwiss ? 'BUSINESS' : 'Business'}
                                            </h4>
                                            <p className={`text-sm opacity-60 ${isSwiss ? 'uppercase tracking-wider text-xs' : ''}`}>
                                                Full suite, 18+ tools
                                            </p>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <button onClick={handleBack} className={buttonSecondary}>
                                    <ArrowLeft size={18} /> Back
                                </button>
                                <button onClick={handleNext} className={buttonPrimary}>
                                    Continue <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 4: Complete */}
                    {currentStep === 'complete' && (
                        <motion.div
                            key="complete"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6 text-center"
                        >
                            <div className={`w-20 h-20 mx-auto flex items-center justify-center ${isSwiss
                                    ? 'bg-[#FF3000] border-4 border-black'
                                    : 'bg-[#c8e6c9] border-2 border-[#2d2d2d] rounded-full shadow-[4px_4px_0px_0px_#2d2d2d]'
                                }`}>
                                <Sparkles size={40} className={isSwiss ? 'text-white' : 'text-[#2d2d2d]'} />
                            </div>

                            <div>
                                <h1 className={`text-3xl mb-2 ${isSwiss ? 'font-bold uppercase tracking-tight' : 'font-[Kalam]'}`}>
                                    {isSwiss ? 'ALL SET!' : 'You\'re All Set! 🎉'}
                                </h1>
                                <p className={`opacity-60 ${isSwiss ? 'uppercase tracking-wider text-sm' : ''}`}>
                                    Your workspace is ready to use
                                </p>
                            </div>

                            <div className={`p-4 border-2 text-left ${isSwiss ? 'border-black bg-white' : 'border-[#2d2d2d] bg-[#fdfbf7] rounded-lg'
                                }`}>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="opacity-60">Theme:</span>
                                        <span className={isSwiss ? 'font-bold uppercase' : 'font-bold'}>
                                            {selectedTheme === 'swiss' ? 'SWISS' : 'Sketch'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="opacity-60">Workspace:</span>
                                        <span className={isSwiss ? 'font-bold uppercase' : 'font-bold'}>
                                            {workspaceName || 'My Workspace'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="opacity-60">Type:</span>
                                        <span className={isSwiss ? 'font-bold uppercase' : 'font-bold'}>
                                            {workspaceType}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <button onClick={handleBack} className={buttonSecondary}>
                                    <ArrowLeft size={18} /> Back
                                </button>
                                <button onClick={handleComplete} className={buttonPrimary}>
                                    {isSwiss ? 'LAUNCH' : 'Launch Dashboard'} <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}

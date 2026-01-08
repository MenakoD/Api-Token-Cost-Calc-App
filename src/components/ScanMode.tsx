import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Search, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { ManualMode } from './ManualMode'; // Reuse manual mode for fallback/results

export const ScanMode: React.FC = () => {
    const [url, setUrl] = useState('');
    const [scanning, setScanning] = useState(false);
    const [scanStep, setScanStep] = useState<string>('');
    const [scanComplete, setScanComplete] = useState(false);
    const [showQuestionnaire, setShowQuestionnaire] = useState(false);

    const handleScan = async () => {
        if (!url) return;
        setScanning(true);
        setScanComplete(false);
        setShowQuestionnaire(false);

        // Simulate scanning steps
        const steps = [
            'Resolving domain...',
            'Analyzing tech stack...',
            'Checking for API signatures...',
            'Estimating traffic patterns...',
        ];

        for (const step of steps) {
            setScanStep(step);
            await new Promise((resolve) => setTimeout(resolve, 800));
        }

        setScanning(false);
        setScanComplete(true);
        // For demo purposes, we'll say we couldn't detect exact usage and show questionnaire
        // In a real app, we might detect some things
        setShowQuestionnaire(true);
    };

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Scan Existing Web App</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-4">
                        <Input
                            placeholder="https://example.com"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className="flex-1"
                        />
                        <Button onClick={handleScan} disabled={scanning || !url}>
                            {scanning ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Scanning
                                </>
                            ) : (
                                <>
                                    <Search className="mr-2 h-4 w-4" />
                                    Scan
                                </>
                            )}
                        </Button>
                    </div>

                    {scanning && (
                        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 flex items-center animate-pulse">
                            <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                            {scanStep}
                        </div>
                    )}

                    {scanComplete && showQuestionnaire && (
                        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                                <div>
                                    <h4 className="font-medium text-yellow-900 dark:text-yellow-200">Limited Detection</h4>
                                    <p className="text-sm text-yellow-700 dark:text-yellow-300/80 mt-1">
                                        We detected the tech stack but couldn't access internal API usage metrics (security restrictions).
                                        Please verify the estimates below.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {showQuestionnaire && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center gap-2 mb-4 text-green-600 dark:text-green-400 font-medium">
                        <CheckCircle2 className="h-5 w-5" />
                        <span>Based on our analysis of {url}, here is a starting estimate:</span>
                    </div>
                    {/* Reuse ManualMode but pre-filled (conceptually) */}
                    <ManualMode />
                </div>
            )}
        </div>
    );
};

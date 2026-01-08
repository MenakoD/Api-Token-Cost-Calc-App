import React from 'react';
import { Calculator, Github, Moon, Sun } from 'lucide-react';
import { Button } from './ui/Button';
import { useTheme } from './ThemeProvider';

export const Navbar: React.FC = () => {
    const { theme, setTheme } = useTheme();

    return (
        <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-50 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Calculator className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900 dark:text-white">API Cost Calc</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                        >
                            <Github className="h-5 w-5" />
                        </a>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-full w-9 h-9 p-0"
                            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                        >
                            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                            <span className="sr-only">Toggle theme</span>
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

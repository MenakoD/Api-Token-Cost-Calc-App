import React from 'react';
import { Github, Twitter, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white dark:bg-gray-950 border-t-4 border-purple-500/50 dark:border-purple-500 py-8 mt-auto transition-colors duration-300 shadow-[0_-5px_20px_-5px_rgba(168,85,247,0.15)] dark:shadow-[0_-5px_20px_-5px_rgba(168,85,247,0.3)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        © {new Date().getFullYear()} API Cost Calculator. All rights reserved.
                    </p>

                    <div className="flex items-center gap-4">
                        {/* Twitter (Blue) */}
                        <a href="#" className="text-gray-400 hover:text-[#1DA1F2] transition-colors transform hover:scale-110">
                            <Twitter className="h-5 w-5" />
                            <span className="sr-only">Twitter</span>
                        </a>

                        {/* X (Black/White) */}
                        <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors transform hover:scale-110">
                            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                            <span className="sr-only">X</span>
                        </a>

                        {/* Instagram (Pink/Gradient) */}
                        <a href="#" className="text-gray-400 hover:text-[#E1306C] transition-colors transform hover:scale-110">
                            <Instagram className="h-5 w-5" />
                            <span className="sr-only">Instagram</span>
                        </a>

                        {/* Meta (Blue) - Using Facebook icon as proxy or custom SVG */}
                        <a href="#" className="text-gray-400 hover:text-[#0668E1] transition-colors transform hover:scale-110">
                            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15h-2.4v-3H10V9.6c0-2.37 1.44-3.66 3.56-3.66 1.02 0 1.9.08 2.15.11v2.49h-1.48c-1.15 0-1.37.55-1.37 1.35V12h2.75l-.36 3h-2.39v6.8C18.56 20.87 22 16.84 22 12c0-5.52-4.48-10-10-10z" />
                            </svg>
                            <span className="sr-only">Meta</span>
                        </a>

                        {/* WhatsApp (Green) */}
                        <a href="#" className="text-gray-400 hover:text-[#25D366] transition-colors transform hover:scale-110">
                            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                            <span className="sr-only">WhatsApp</span>
                        </a>

                        {/* GitHub (Black/White) */}
                        <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors transform hover:scale-110">
                            <Github className="h-5 w-5" />
                            <span className="sr-only">GitHub</span>
                        </a>

                        {/* Discord (Blurple) */}
                        <a href="#" className="text-gray-400 hover:text-[#5865F2] transition-colors transform hover:scale-110">
                            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037 13.48 13.48 0 00-.59 1.203 18.318 18.318 0 00-7.131 0 13.45 13.45 0 00-.593-1.203.077.077 0 00-.079-.037 19.736 19.736 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.331c-1.18 0-2.156-1.085-2.156-2.419 0-1.333.956-2.418 2.156-2.418 1.21 0 2.176 1.085 2.156 2.418 0 1.334-.956 2.419-2.156 2.419zm7.975 0c-1.18 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.156-2.418 1.21 0 2.176 1.085 2.156 2.418 0 1.334-.946 2.419-2.156 2.419z" />
                            </svg>
                            <span className="sr-only">Discord</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

import React from "react";
import { BentoCard } from "./BentoCard";
import { siteMetadata } from "app/data/siteMetadata";

export function CalendarBento() {
  const socialLinks = [
    {
      name: "LinkedIn",
      url: siteMetadata.linkedin,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 7.75C4.75 6.09315 6.09315 4.75 7.75 4.75H16.25C17.9069 4.75 19.25 6.09315 19.25 7.75V16.25C19.25 17.9069 17.9069 19.25 16.25 19.25H7.75C6.09315 19.25 4.75 17.9069 4.75 16.25V7.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.75 16.25V14C10.75 12.7574 11.7574 11.75 13 11.75C14.2426 11.75 15.25 12.7574 15.25 14V16.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.75 11.75V16.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.75 11.75V16.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.75 8.75V9.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: siteMetadata.instagram,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4.75"
            y="4.75"
            width="14.5"
            height="14.5"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16.5" cy="7.5" r="0.75" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      url: siteMetadata.github,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 12C4.75 10.7811 5.05079 9.63249 5.58219 8.62429L4.80156 6.0539C4.53964 5.19151 5.46262 4.44997 6.24833 4.89154L8.06273 5.91125C9.1965 5.17659 10.5484 4.75 12 4.75C13.4526 4.75 14.8054 5.17719 15.9396 5.91278L17.7624 4.8911C18.549 4.45014 19.4715 5.19384 19.2075 6.05617L18.42 8.62837C18.95 9.63558 19.25 10.7828 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "Facebook",
      url: siteMetadata.facebook,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 7.75C4.75 6.09315 6.09315 4.75 7.75 4.75H16.25C17.9069 4.75 19.25 6.09315 19.25 7.75V16.25C19.25 17.9069 17.9069 19.25 16.25 19.25H7.75C6.09315 19.25 4.75 17.9069 4.75 16.25V7.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 19.25V13H16L16.5 10.5H13.5V9.25C13.5 8.42157 14.1716 7.75 15 7.75H16.5V5.25H15C12.9289 5.25 11.25 6.92893 11.25 9V10.5H9V13H11.25V19.25H13.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      url: siteMetadata.whatsapp,
      icon: (
        <svg
          className="h-10 w-10"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.75 19.25L5.82 15.58C5.1 14.35 4.75 12.95 4.75 11.5C4.75 7.22 8.22 3.75 12.5 3.75C16.78 3.75 20.25 7.22 20.25 11.5C20.25 15.78 16.78 19.25 12.5 19.25C11.05 19.25 9.65 18.9 8.42 18.18L4.75 19.25Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 9.25C9.65 8.88 9.95 8.5 10.4 8.25C10.85 8 11.35 8 11.75 8.25C12.15 8.5 12.4 8.95 12.4 9.45C12.4 9.95 12.25 10.35 11.95 10.65C11.65 10.95 11.25 11.15 10.75 11.15C10.25 11.15 9.85 11.35 9.55 11.65C9.25 11.95 9.1 12.35 9.1 12.85V13.25M15.5 14.75C15.5 14.95 15.4 15.15 15.25 15.3C15.1 15.45 14.9 15.55 14.7 15.55H9.3C9.1 15.55 8.9 15.45 8.75 15.3C8.6 15.15 8.5 14.95 8.5 14.75V13.5C8.5 13.3 8.6 13.1 8.75 12.95C8.9 12.8 9.1 12.7 9.3 12.7H14.7C14.9 12.7 15.1 12.8 15.25 12.95C15.4 13.1 15.5 13.3 15.5 13.5V14.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <BentoCard height="h-auto sm:h-[220px]">
      <div className="flex h-full flex-col">
          <h2 className="mb-4 text-base font-medium">Let&apos;s connect</h2>
        <p className="mb-4 sm:mb-6 text-sm sm:text-base text-text-secondary">
          Feel free to reach out on any of these platforms!
        </p>
        <div className="mt-auto grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center rounded-lg border border-border-primary bg-dark-secondary p-3 sm:p-4 text-gray-400 transition-all duration-200 hover:border-indigo-400 hover:text-indigo-400 hover:shadow-lg"
              aria-label={social.name}
            >
              {social.icon}
              <span className="mt-2 text-xs font-medium">{social.name}</span>
            </a>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}

import Link from "next/link";
import { CommunityWallModal } from "@/app/components/CommunityWallModal";
import { InfiniteCanvas } from "@/app/components/InfiniteCanvas";
import { CommunityWallCard } from "@/app/components/CommunityWallCard";
import { GridWrapper } from "../components/GridWrapper";
import { Button } from "../components/Button";

type SearchParamProps = {
  searchParams: Promise<{ show: string }>;
};

// Static messages data
const staticMessages = [
  {
    id: "1",
    message: "Great work on the portfolio! Love the design and animations. 🎨",
    patternindex: 1,
    creator_name: "Ali Adnan",
    creator_avatar_url: "https://i.pravatar.cc/150?img=1",
    rotation: -2,
    created_at: "2024-12-01T10:00:00Z"
  },
  {
    id: "2",
    message: "Your blog posts are incredibly insightful. Keep sharing your knowledge! 📚",
    patternindex: 2,
    creator_name: "Tahira",
    creator_avatar_url: "https://i.pravatar.cc/150?img=2",
    rotation: 3,
    created_at: "2024-12-02T14:30:00Z"
  },
  {
    id: "3",
    message: "Impressive work at XAIBRIDGE! The team is doing amazing things. 🚀",
    patternindex: 3,
    creator_name: "Emily Rodriguez",
    creator_avatar_url: "https://i.pravatar.cc/150?img=3",
    rotation: -1,
    created_at: "2024-12-03T09:15:00Z"
  },
  {
    id: "4",
    message: "Thanks for the valuable insights on web development best practices! 💻",
    patternindex: 4,
    creator_name: "David Kim",
    creator_avatar_url: "https://i.pravatar.cc/150?img=4",
    rotation: 2,
    created_at: "2024-12-04T16:45:00Z"
  },
  {
    id: "5",
    message: "Your expertise in WordPress and Shopify is truly remarkable! 🌟",
    patternindex: 1,
    creator_name: "Lisa Anderson",
    creator_avatar_url: "https://i.pravatar.cc/150?img=5",
    rotation: -3,
    created_at: "2024-12-05T11:20:00Z"
  },
  {
    id: "6",
    message: "Love the performance optimization tips. My site is so much faster now! ⚡",
    patternindex: 2,
    creator_name: "James Wilson",
    creator_avatar_url: "https://i.pravatar.cc/150?img=6",
    rotation: 1,
    created_at: "2024-12-06T13:00:00Z"
  },
  {
    id: "7",
    message: "XAIBRIDGE is setting new standards in digital innovation. Proud to follow! 🎯",
    patternindex: 3,
    creator_name: "Rachel Thompson",
    creator_avatar_url: "https://i.pravatar.cc/150?img=7",
    rotation: -2,
    created_at: "2024-12-07T08:30:00Z"
  },
  {
    id: "8",
    message: "Your SEO strategies have helped my business tremendously. Thank you! 📈",
    patternindex: 4,
    creator_name: "Alex Martinez",
    creator_avatar_url: "https://i.pravatar.cc/150?img=8",
    rotation: 2,
    created_at: "2024-12-08T15:10:00Z"
  },
  {
    id: "9",
    message: "The way you explain complex topics is brilliant. Keep it up! 🧠",
    patternindex: 1,
    creator_name: "Sophia Lee",
    creator_avatar_url: "https://i.pravatar.cc/150?img=9",
    rotation: -1,
    created_at: "2024-12-09T10:45:00Z"
  },
  {
    id: "10",
    message: "Inspiring leadership at XAIBRIDGE. Looking forward to more innovations!",
    patternindex: 2,
    creator_name: "Daniel Brown",
    creator_avatar_url: "https://i.pravatar.cc/150?img=10",
    rotation: 3,
    created_at: "2024-12-10T12:25:00Z"
  }
];

export default async function Page({ searchParams }: SearchParamProps) {
  const messages = staticMessages;

  const show = (await searchParams).show === "true";

  return (
    <>
      <title>Community Wall | M Moiz Hassan</title>
      {show ? <CommunityWallModal /> : null}

      {/* Page Header */}
      <div className="mt-14 pb-8 md:mt-16">
        <GridWrapper>
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="mx-auto max-w-2xl text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">
                Community Wall
              </h1>
              <p className="mx-auto max-w-2xl text-center text-lg text-text-secondary">
                Leave a message, share your thoughts, or just say hello.
              </p>
              <p className="mx-auto hidden max-w-2xl text-center text-lg text-text-secondary md:block">
                Click and drag to explore all the messages scattered across the
                canvas.
              </p>
            </div>
            {/* Desktop Add Button */}
            <div className="hidden pb-2 text-center md:block">
              <Button variant="primary" href="/community-wall?show=true">
                Leave a note
              </Button>
            </div>
          </div>
        </GridWrapper>
      </div>

      {/* Mobile: Original Grid Layout with sticky button */}
      <div className="block min-h-screen md:hidden">
        {/* Messages Grid with extra bottom padding */}
        <div className="flex flex-wrap justify-center gap-12 p-6 pb-40">
          {messages?.map((message) => (
            <CommunityWallCard
              key={message.id}
              message={message.message}
              patternIndex={message.patternindex}
              author={message.creator_name}
              profilePicture={message.creator_avatar_url}
              rotation={message.rotation}
              className="h-[300px] w-[250px] shadow-[12px_12px_0px_0px_rgba(214,218,222,0.3)]"
            />
          ))}
        </div>

        {/* Sticky button container */}
        <div className="pointer-events-none sticky bottom-0 -mt-40 mb-8 flex h-32 items-end justify-center bg-gradient-to-b from-transparent to-zinc-300 pb-8">
          <Link href="/community-wall?show=true">
            <button
              className="group pointer-events-auto flex h-[60px] w-[60px] items-center justify-center rounded-full bg-dark-primary shadow-lg transition-transform hover:scale-110"
              aria-label="Add new item"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-gray-400 group-hover:text-gray-200"
              >
                <path
                  d="M12 4V20M4 12H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </Link>
        </div>
      </div>

      {/* Desktop: Infinite Canvas */}
      <GridWrapper className="hidden md:block">
        <InfiniteCanvas messages={messages || []} />
      </GridWrapper>
    </>
  );
}

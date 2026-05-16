import React from "react";
import { useUserStore } from "@/stores/UserStore";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  Grid3X3,
  Clapperboard,
  UserSquare,
  PlusSquare,
  Menu,
  Camera,
} from "lucide-react";

const ProfilePage: React.FC = () => {
  const { username, avatar_url } = useUserStore();

  const displayName = username || "Hieu Tran";
  const handle = username
    ? `@${username.toLowerCase().replace(/\s+/g, "")}`
    : "@hieuminh3335";

  const postsCount = 0;
  const followersCount = 0;
  const followingCount = 69;

  return (
    <div className="min-h-screen bg-white text-black">
 
      <header className="sticky top-0 z-10 bg-white px-4 h-12 flex items-center justify-between">
        <h1 className="font-semibold text-base">{handle}</h1>
        <div className="flex items-center gap-4">
          <PlusSquare className="w-6 h-6" />
          <Menu className="w-6 h-6" />
        </div>
      </header>

      {/* ================= PROFILE INFO ================= */}
      <section className="px-4 py-4">
        <div className="flex items-center">
          {/* Avatar */}
          <Avatar className="w-20 h-20 border border-gray-300">
            <AvatarImage src={avatar_url || "/placeholder-avatar.jpg"} />
            <AvatarFallback className="bg-gray-100 text-xl">
              {displayName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          {/* Stats */}
          <div className="flex flex-1 justify-around text-center ml-6">
            <div>
              <div className="font-semibold">{postsCount}</div>
              <div className="text-sm text-gray-600">bài viết</div>
            </div>
            <div>
              <div className="font-semibold">{followersCount}</div>
              <div className="text-sm text-gray-600">người theo dõi</div>
            </div>
            <div>
              <div className="font-semibold">{followingCount}</div>
              <div className="text-sm text-gray-600">đang theo dõi</div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4">
          <p className="font-semibold text-sm">{displayName}</p>
          <p className="text-sm text-gray-800">No bio yet.</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-4">
          <Button
            variant="outline"
            className="flex-1 h-8 text-sm font-medium"
          >
            Chỉnh sửa trang cá nhân
          </Button>
          <Button
            variant="outline"
            className="flex-1 h-8 text-sm font-medium"
          >
            Chia sẻ trang cá nhân
          </Button>
        </div>
      </section>

      {/* ================= TABS ================= */}
      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid grid-cols-3 border-t border-gray-200 bg-white">
          <TabsTrigger
            value="posts"
            className="rounded-none data-[state=active]:border-b-2 border-black"
          >
            <Grid3X3 className="w-6 h-6" />
          </TabsTrigger>

          <TabsTrigger
            value="reels"
            className="rounded-none data-[state=active]:border-b-2 border-black"
          >
            <Clapperboard className="w-6 h-6" />
          </TabsTrigger>

          <TabsTrigger
            value="tagged"
            className="rounded-none data-[state=active]:border-b-2 border-black"
          >
            <UserSquare className="w-6 h-6" />
          </TabsTrigger>
        </TabsList>

        {/* ================= POSTS ================= */}
        <TabsContent value="posts">
          <div className="grid grid-cols-3 gap-[1px] bg-gray-200">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-gray-100"
              />
            ))}
          </div>
        </TabsContent>

        {/* ================= REELS ================= */}
        <TabsContent value="reels">
          <div className="flex flex-col items-center justify-center py-16 text-gray-500">
            <Clapperboard className="w-12 h-12 mb-4" />
            <p className="font-semibold">Chưa có Reels</p>
          </div>
        </TabsContent>

        {/* ================= TAGGED ================= */}
        <TabsContent value="tagged">
          <div className="flex flex-col items-center py-16 text-center px-8">
            <div className="w-20 h-20 rounded-full border flex items-center justify-center mb-4">
              <Camera className="w-10 h-10 text-gray-400" />
            </div>
            <p className="font-semibold text-lg">Ảnh có mặt bạn</p>
            <p className="text-sm text-gray-600 mt-2">
              Khi mọi người gắn thẻ bạn trong ảnh, ảnh sẽ xuất hiện tại đây.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfilePage;

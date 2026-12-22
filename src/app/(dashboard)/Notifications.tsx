"use client";

import { useState, useEffect, useRef } from "react";
import { notifications } from "@/utils/dashboard/notifications";
import { Bell } from "lucide-react";

const Notifications = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={notificationRef}>
      <button
        className="size-11.5 rounded-full border border-line bg-surface place-items-center cursor-pointer hover:border-foreground"
        onClick={() => {
          setShowNotifications(!showNotifications);
        }}
      >
        <Bell size={22} />
        <span className="absolute bg-danger rounded-full size-2.5 border-2 border-surface top-2.5"></span>
      </button>
      {showNotifications && (
        <div className="absolute top-14 -right-15 min-[490px]:right-0 w-[min(370px,calc(100vw-40px))] bg-surface border border-line rounded-[18px] shadow-card z-30">
          <div className="flex justify-between px-4 py-3.5 items-center border-b border-line">
            <b>Notifications</b>
            <button className="font-semibold underline cursor-pointer text-[13.5px]">
              Mark all as read
            </button>
          </div>
          <ul className="divide-y divide-line text-[14.5px]">
            {notifications.map((notification) => (
              <li
                key={notification.id}
                className={`py-3.25 px-4 grid gap-px ${notification.status === "unread" ? "bg-[color-mix(in_srgb,var(--gold)_12%,transparent)]" : ""}`}
              >
                <b className="font-semibold">{notification.title}</b>
                <span className="text-muted">{notification.description}</span>
                <time className="text-muted text-[12.5px]">
                  {notification.time}
                </time>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Notifications;

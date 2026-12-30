
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowRight, FiHeart, FiUsers } from "react-icons/fi";
import { HiOutlineHandRaised } from "react-icons/hi2";
import { getStats } from "@/lib/fetchData";

interface Stats {
  peopleHelped: number;
  helpRequests: number;
  successfulDonations: number;
  verifiedSupport: number;
}

const Banner = () => {
  const [stats, setStats] = useState<Stats>({
    peopleHelped: 0,
    helpRequests: 0,
    successfulDonations: 0,
    verifiedSupport: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStats();
  }, []);

  const statistics = [
    {
      icon: <FiUsers className="text-3xl text-[#0F4C5C]" />,
      value: stats.peopleHelped,
      label: "People Helped",
    },
    {
      icon: <FiHeart className="text-3xl text-[#E36414]" />,
      value: stats.helpRequests,
      label: "Help Requests",
    },
    {
      icon: (
        <HiOutlineHandRaised className="text-3xl text-[#0F4C5C]" />
      ),
      value: stats.successfulDonations,
      label: "Successful Donations",
    },
    {
      icon: <FiHeart className="text-3xl text-[#E36414]" />,
      value: `${stats.verifiedSupport}%`,
      label: "Verified Support",
    },
  ];

  return (
    <section className="bg-[#F8F9FA] w-11/12 mx-auto py-4">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-0.5 w-8 bg-[#E36414]" />
            <p className="text-sm font-medium uppercase tracking-wide text-[#0F4C5C]">
              Together We Can Make A Difference
            </p>
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-tight text-[#0F4C5C] md:text-5xl">
            Helping People,
            <br />
            Making a Difference
          </h1>

          <p className="mt-5 max-w-lg leading-7 text-[#1D2D44]/75">
            CareBridge brings people who need help together with those who are ready to help, creating a simple way to support others and make a difference.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/help-request"
              className="flex items-center gap-2 rounded-lg bg-[#FB8B24] px-6 py-3 font-medium text-white transition hover:bg-[#E36414]"
            >
              Get Help
              <FiArrowRight />
            </Link>

            <Link
              href="/help-seekers"
              className="flex items-center gap-2 rounded-lg border border-[#0F4C5C] px-6 py-3 font-medium text-[#0F4C5C] transition hover:bg-[#0F4C5C] hover:text-white"
            >
              Explore Help Requests
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[40%_10%_40%_10%]">
            <Image
              src="/images/banner.png"
              alt="People helping each other"
              width={700}
              height={500}
              className="h-[300px] w-full object-cover md:h-[400px]"
            />
          </div>

          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0F4C5C] shadow-md">
            <HiOutlineHandRaised className="text-xl text-[#E36414]" />
            Your Support Matters
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-4 md:p-7">
        {statistics.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3"
          >
            {item.icon}

            <div>
              <h3 className="font-bold text-[#0F4C5C]">
                {typeof item.value === "number"
                  ? item.value.toLocaleString()
                  : item.value}
              </h3>

              <p className="text-sm text-[#1D2D44]/60">
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Banner;

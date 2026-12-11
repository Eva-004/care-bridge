
import { FiHeart, FiShield, FiUsers } from "react-icons/fi";

const AboutOverview = () => {
  return (
    <section className="bg-white py-8">
      <div className="mx-auto grid w-11/12 max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-semibold uppercase tracking-widest text-[#E36414]">
            About CareBridge
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0F4C5C] md:text-4xl">
            A Bridge Between Need and Kindness
          </h2>

          <p className="mt-5 leading-8 text-[#1D2D44]/70">
            CareBridge is a two-way donation platform that connects people
            facing financial difficulties with those who are willing to help.
            Help seekers can request financial assistance, while donors can
            discover genuine needs and support people according to their ability.
          </p>

          <p className="mt-4 leading-8 text-[#1D2D44]/70">
            Every request goes through an administrative review process before
            becoming available to donors. Our goal is to make giving and
            receiving financial assistance easier, more organized, and
            transparent.
          </p>
        </div>

        <div className="space-y-6 rounded-3xl bg-[#F8F9FA] p-7 md:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F4C5C]/10 text-2xl text-[#0F4C5C]">
              <FiUsers />
            </div>
            <div>
              <h3 className="font-bold text-[#0F4C5C]">Help Seekers</h3>
              <p className="mt-2 text-sm leading-6 text-[#1D2D44]/65">
                Submit financial assistance requests, provide supporting
                documents, and track request status.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FB8B24]/10 text-2xl text-[#E36414]">
              <FiHeart />
            </div>
            <div>
              <h3 className="font-bold text-[#0F4C5C]">Donors</h3>
              <p className="mt-2 text-sm leading-6 text-[#1D2D44]/65">
                Explore approved help requests, make donations, and track
                personal contributions.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F4C5C]/10 text-2xl text-[#0F4C5C]">
              <FiShield />
            </div>
            <div>
              <h3 className="font-bold text-[#0F4C5C]">Administrators</h3>
              <p className="mt-2 text-sm leading-6 text-[#1D2D44]/65">
                Verify requests, approve or reject applications, and manage
                users, donations, and campaigns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOverview;

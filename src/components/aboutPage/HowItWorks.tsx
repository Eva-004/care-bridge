
import {
  FiFileText,
  FiShield,
  FiSearch,
  FiHeart,
  FiCreditCard,
  FiCheckCircle,
} from "react-icons/fi";

const steps = [
  {
    icon: <FiFileText />,
    number: "01",
    title: "Request Help",
    description:
      "Help seekers submit their financial needs with necessary details and supporting documents.",
  },
  {
    icon: <FiShield />,
    number: "02",
    title: "Admin Verification",
    description:
      "Administrators review the submitted information and verify requests before approval.",
  },
  {
    icon: <FiSearch />,
    number: "03",
    title: "Discover Requests",
    description:
      "Approved requests become visible to donors who can choose whom they want to support.",
  },
  {
    icon: <FiCreditCard />,
    number: "04",
    title: "Make Donations",
    description:
      "Donors select an amount according to their ability and complete the donation.",
  },
];

const HowItWorks = () => {
  return (
    <>
      <section className="mx-auto w-11/12 max-w-7xl py-16 md:py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-[#E36414]">
            How It Works
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#0F4C5C] md:text-4xl">
            From Requesting Help to Receiving Support
          </h2>

          <p className="mt-4 leading-7 text-[#1D2D44]/65">
            A simple verification-based process that connects people in need
            with people who care.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[#0F4C5C]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-[#FB8B24]">
                  {step.number}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C5C]/10 text-2xl text-[#0F4C5C]">
                  {step.icon}
                </div>
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#0F4C5C]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#1D2D44]/65">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto w-11/12 max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-[#E36414]">
              Donation Process
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#0F4C5C] md:text-4xl">
              Every Donation Makes a Difference
            </h2>

            <p className="mt-4 leading-7 text-[#1D2D44]/65">
              Donors can directly choose approved requests and contribute
              according to their ability.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <FiSearch />,
                title: "Choose a Request",
                description:
                  "Explore approved help requests and select a person or cause you want to support.",
              },
              {
                icon: <FiCreditCard />,
                title: "Contribute Any Amount",
                description:
                  "Choose your donation amount and complete the payment through the available payment process.",
              },
              {
                icon: <FiHeart />,
                title: "Support Someone",
                description:
                  "Your successful contribution is recorded against the selected request and helps address the help seeker's financial needs.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F8F9FA] p-7 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FB8B24]/10 text-3xl text-[#E36414]">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#0F4C5C]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#1D2D44]/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-11/12 max-w-7xl py-16">
        <div className="rounded-3xl bg-[#0F4C5C] p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="font-semibold uppercase tracking-widest text-[#FB8B24]">
                Trust & Transparency
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white">
                Your Trust Matters to Us
              </h2>

              <p className="mt-4 leading-8 text-white/70">
                We understand that donating money requires trust. CareBridge
                reviews help requests before making them available to donors,
                helping create a more dependable donation environment.
              </p>
            </div>

            <div className="space-y-5">
              {[
                "Administrative review of help requests",
                "Supporting document verification",
                "Only approved requests available to donors",
                "Donation history and request status tracking",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <FiCheckCircle className="shrink-0 text-xl text-[#FB8B24]" />
                  <p className="text-sm text-white/90">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;

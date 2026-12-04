import {
  MessageSquare,
  Headphones,
  PackageCheck,
  ReceiptText,
} from "lucide-react";

const safeRentalItems = [
  {
    icon: MessageSquare,
    title: "Tell us what you need",
    description: "Buying equipment, fixing a fault or planning your IT? Send an enquiry, call or visit us in Ikeja.",
  },
  {
    icon: ReceiptText,
    title: "Review your quote",
    description: "We clarify your requirements, assess the issue where needed and explain the options, scope and costs.",
  },
  {
    icon: PackageCheck,
    title: "Let’s get it sorted",
    description: "Once you approve, we arrange your equipment supply, repair, installation or support on agreed terms.",
  },
  {
    icon: Headphones,
    title: "Stay supported",
    description: "Get after-sales help, practical guidance and maintenance options. On-site and remote support are available by arrangement.",
  },
];

export function HomeRentSafely() {
  return (
    <section id="how-it-works" aria-labelledby="service-process-heading" className="scroll-mt-40 bg-white text-[#08234a]">
      <div className="container-page py-14 md:py-16">
        <div className="text-center">

          <h2 id="service-process-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
            How it works with Service Centre
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#506177]">From your first enquiry to ongoing support, we’ll help you take the next step.</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {safeRentalItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#edf5fe] text-[#0075ed]">
                <item.icon className="h-12 w-12 stroke-[1.7]" aria-hidden />
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-tight">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[240px] text-sm leading-6 text-[#506177]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

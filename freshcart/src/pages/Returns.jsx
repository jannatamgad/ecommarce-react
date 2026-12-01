import {
  FaBan,
  FaBoxOpen,
  FaCheckCircle,
  FaClipboardList,
  FaExchangeAlt,
  FaHeadset,
  FaMoneyBillWave,
  FaUndo,
} from "react-icons/fa";
import { InfoCard, InfoHero, NeedHelp, NumberedItems, PageFooterNav } from "../components/info";

const steps = [
  ["Request", "Contact support with your order number."],
  ["Pack", "Keep the item unused, in its original packaging."],
  ["Send back", "Follow the instructions we send you."],
  ["Get refunded", "Refunds arrive 5-7 business days after we receive it."],
];

export default function Returns() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <InfoHero icon={FaExchangeAlt} title="Returns & Refunds" subtitle="Easy returns within 14 days of delivery" />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">How returns work</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-primary-600 text-white font-bold flex items-center justify-center shrink-0 ring-4 ring-primary-100">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
                  <p className="text-gray-500 text-xs mt-0.5">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <InfoCard icon={FaUndo} eyebrow="Section 1" title="Return Policy">
            <NumberedItems
              number={1}
              items={[
                "Our return policy allows returns within 14 days of delivery for most items.",
                "Products must be unused and in original packaging.",
                "Keep your order number handy, you'll need it to start a return.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaCheckCircle} eyebrow="Section 2" title="Eligible Items">
            <NumberedItems
              number={2}
              items={[
                "Items in their original, unused condition.",
                "Items that arrived damaged or defective.",
                "Items that don't match what you ordered.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaBan} eyebrow="Section 3" title="Non-Returnable Items">
            <NumberedItems
              number={3}
              items={[
                "Perishable goods such as fresh food.",
                "Opened personal-care and hygiene products.",
                "Items returned after the 14-day window.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaMoneyBillWave} eyebrow="Section 4" title="Refund Timeline">
            <NumberedItems
              number={4}
              items={[
                "Refunds will be processed within 5-7 business days after receiving the returned item.",
                "Refunds go back to the original payment method.",
                "For cash on delivery orders, our team will arrange the refund with you.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaClipboardList} eyebrow="Section 5" title="How to Start a Return">
            <NumberedItems
              number={5}
              items={[
                "Find your order number in your order history.",
                "Send us a message from the Contact Us page with that number and the reason for the return.",
                "We'll reply with return instructions.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaBoxOpen} eyebrow="Section 6" title="Damaged or Wrong Items">
            <NumberedItems
              number={6}
              items={[
                "Contact us as soon as possible and include photos of the item and its packaging.",
                "We'll offer a replacement or a full refund.",
                "You won't pay return shipping for items that were our mistake.",
              ]}
            />
          </InfoCard>
        </div>

        <NeedHelp icon={FaHeadset} />
        <PageFooterNav to="/track-order" label="Track Your Order" />
      </div>
    </div>
  );
}

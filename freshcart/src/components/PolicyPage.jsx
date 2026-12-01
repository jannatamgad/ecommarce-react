import { InfoCard, InfoHero, NumberedItems, PageFooterNav } from "./info";

const TONES = {
  amber: {
    box: "from-amber-50 to-amber-100/50 border-amber-200",
    icon: "bg-amber-500 shadow-amber-500/25",
    title: "text-amber-900",
    text: "text-amber-800",
  },
  primary: {
    box: "from-primary-50 to-primary-100/50 border-primary-200",
    icon: "bg-primary-500 shadow-primary-500/25",
    title: "text-primary-900",
    text: "text-primary-800",
  },
};


export default function PolicyPage({ icon, title, updated, notice, articles, next }) {
  const tone = TONES[notice.tone] || TONES.primary;
  const NoticeIcon = notice.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <InfoHero icon={icon} title={title} subtitle={`Last updated: ${updated}`} />

      <div className="container mx-auto px-4 py-12">
        <div className={`bg-gradient-to-r ${tone.box} border rounded-3xl p-6 sm:p-8 mb-12 shadow-sm`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-2xl ${tone.icon} text-white flex items-center justify-center flex-shrink-0 shadow-lg`}>
              <NoticeIcon size={20} />
            </div>
            <div>
              <h2 className={`text-lg font-bold ${tone.title} mb-2`}>{notice.title}</h2>
              <p className={`${tone.text} leading-relaxed`}>{notice.text}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {articles.map((a, i) => (
            <InfoCard key={a.title} icon={a.icon} eyebrow={`Article ${i + 1}`} title={a.title}>
              {a.items ? (
                <NumberedItems number={i + 1} items={a.items} />
              ) : (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {a.text}
                  {a.email && (
                    <>
                      {" "}
                      <a
                        href={`mailto:${a.email}`}
                        className="text-primary-600 hover:text-primary-700 font-semibold hover:underline"
                      >
                        {a.email}
                      </a>
                    </>
                  )}
                </p>
              )}
            </InfoCard>
          ))}
        </div>

        <PageFooterNav to={next.to} label={next.label} />
      </div>
    </div>
  );
}

// src/pages/About.jsx
const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* هدر صفحه */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">درباره لوگوآکادمی</h1>
          <p className="text-xl max-w-3xl mx-auto">
            ما از سال ۱۳۹۵ تا امروز بیش از ۵۰,۰۰۰ دانشجو رو به موفقیت رسوندیم
          </p>
        </div>
      </section>

      {/* آمار */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "۵۰,۰۰۰+", label: "دانشجو" },
            { num: "۱۰۰+", label: "دوره آموزشی" },
            { num: "۹۸٪", label: "رضایت دانشجویان" },
            { num: "۱۰ سال", label: "تجربه آموزش" },
          ].map((item, i) => (
            <div key={i}>
              <h3 className="text-4xl font-bold text-indigo-600">{item.num}</h3>
              <p className="text-gray-600 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ماموریت */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">ماموریت ما</h2>
          <p className="text-xl text-gray-700 leading-9">
            ما باور داریم که آموزش با کیفیت نباید گران باشه. هدفمون اینه که بهترین آموزش رو با کمترین هزینه در اختیار همه جوونای ایران قرار بدیم و کمک کنیم تا آینده شغلی بهتری داشته باشن.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
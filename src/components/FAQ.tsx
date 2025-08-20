import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "क्या मुझे coding की जरूरत होगी?",
      answer: "बिल्कुल नहीं! यह course specifically no-code AI agents बनाने के लिए design किया गया है। आप बिना कोई programming knowledge के AI agents बना सकेंगे।"
    },
    {
      question: "Course कितने समय का है?",
      answer: "यह course total 5 hours 54 minutes का है। आप अपनी सुविधा के अनुसार इसे complete कर सकते हैं क्योंकि lifetime access मिलता है।"
    },
    {
      question: "क्या support मिलेगा?",
      answer: "हाँ! आपको 24/7 WhatsApp support मिलेगा (9561620042)। कोई भी doubt हो तो आप directly मुझसे contact कर सकते हैं।"
    },
    {
      question: "क्या beginners के लिए suitable है?",
      answer: "हाँ, यह course all levels के लिए है। Beginner से advanced तक सभी इससे benefit ले सकते हैं। सभी concepts को basic से explain किया गया है।"
    },
    {
      question: "Course में क्या practical examples हैं?",
      answer: "Course में real-world examples हैं जैसे email automation, social media posting, expense tracking, invoice processing और बहुत कुछ।"
    },
    {
      question: "क्या refund policy है?",
      answer: "अगर payment successful नहीं होता या enrollment नहीं होता तो 48 hours के अंदर automatic refund हो जाता है।"
    },
    {
      question: "Course material कैसे access करूं?",
      answer: "Enrollment के तुरंत बाद आपको course access मिल जाएगा। Mobile और desktop दोनों पर access कर सकते हैं।"
    },
    {
      question: "क्या price बढ़ेगी?",
      answer: "हाँ, यह launch price है। 48 hours बाद price ₹4,999 हो जाएगी। अभी enroll करें और ₹3,500 बचाएं!"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-foreground/70">
            सभी common questions के answers यहाँ हैं
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="ai-card px-6"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-foreground/70 mb-4">
            Still have questions?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/919561620042" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-success/10 text-success border border-success/20 rounded-lg hover:bg-success/20 transition-colors"
            >
              📱 WhatsApp: 9561620042
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Copy, Send } from 'lucide-react';
import { PROFILE_META } from '../../data/portfolioData';
import { useTranslation } from '../../i18n/useTranslation';

export function ContactSection() {
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const buildMessageBody = () => {
    const lines = [
      `From: ${name.trim() || 'Portfolio Visitor'}`,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : '',
      '',
      message.trim(),
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));
    return lines.join('\n');
  };

  const handleComposeEmail = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormNotice({ type: 'error', text: t('contact.form.validationError') });
      return;
    }

    const finalSubject =
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const body = buildMessageBody();
    const mailto = `mailto:${PROFILE_META.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setFormNotice({ type: 'success', text: t('contact.form.emailOpened') });
  };

  const handleCopyDraft = async () => {
    if (!name.trim() || !message.trim()) {
      setFormNotice({ type: 'error', text: t('contact.form.validationError') });
      return;
    }
    const finalSubject =
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const fullText = `To: ${PROFILE_META.email}\nSubject: ${finalSubject}\n\n${buildMessageBody()}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setFormNotice({ type: 'success', text: t('contact.form.draftCopied') });
    } catch {
      setFormNotice(null);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111114] dark:text-white [text-wrap:balance]">
              {t('contact.heading')}
            </h2>
            <p className="mt-2.5 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>

          {/* Centered Interactive Message Composer */}
          <div className="bg-white dark:bg-[#111115] border border-[#E4E4E7] dark:border-[#23232A] rounded-2xl p-6 sm:p-8">

            <form onSubmit={handleComposeEmail} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#3F3F46] dark:text-[#C4C4CC] mb-1.5"
                    >
                      {t('contact.form.name')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formNotice) setFormNotice(null);
                      }}
                      placeholder={t('contact.form.namePlaceholder')}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111114] dark:text-white placeholder:text-[#8E8E98] bg-[#FAFAFA] dark:bg-[#0B0B0E] border border-[#D4D4D8] dark:border-[#272730] rounded-lg focus:outline-none focus:border-[#DC2626] dark:focus:border-[#EF4444] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#3F3F46] dark:text-[#C4C4CC] mb-1.5"
                    >
                      {t('contact.form.email')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={t('contact.form.emailPlaceholder')}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111114] dark:text-white placeholder:text-[#8E8E98] bg-[#FAFAFA] dark:bg-[#0B0B0E] border border-[#D4D4D8] dark:border-[#272730] rounded-lg focus:outline-none focus:border-[#DC2626] dark:focus:border-[#EF4444] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#3F3F46] dark:text-[#C4C4CC] mb-1.5"
                  >
                    {t('contact.form.subject')}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t('contact.form.subjectPlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm text-[#111114] dark:text-white placeholder:text-[#8E8E98] bg-[#FAFAFA] dark:bg-[#0B0B0E] border border-[#D4D4D8] dark:border-[#272730] rounded-lg focus:outline-none focus:border-[#DC2626] dark:focus:border-[#EF4444] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#3F3F46] dark:text-[#C4C4CC] mb-1.5"
                  >
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formNotice) setFormNotice(null);
                    }}
                    placeholder={t('contact.form.messagePlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm text-[#111114] dark:text-white placeholder:text-[#8E8E98] bg-[#FAFAFA] dark:bg-[#0B0B0E] border border-[#D4D4D8] dark:border-[#272730] rounded-lg focus:outline-none focus:border-[#DC2626] dark:focus:border-[#EF4444] transition-colors resize-y"
                  />
                </div>

                {formNotice && (
                  <p
                    role="status"
                    className={`text-xs font-medium px-3.5 py-2.5 rounded-lg border ${
                      formNotice.type === 'error'
                        ? 'bg-[#FEF2F2] dark:bg-[#2A1215] text-[#B91C1C] dark:text-[#FCA5A5] border-[#FECACA] dark:border-[#7F1D1D]'
                        : 'bg-[#F4F4F6] dark:bg-[#17171F] text-[#111114] dark:text-[#F4F4F6] border-[#D4D4D8] dark:border-[#2E2E38]'
                    }`}
                  >
                    {formNotice.text}
                  </p>
                )}

                <div className="flex flex-nowrap items-center gap-2 sm:gap-3 pt-1">
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    type="submit"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap min-w-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t('contact.form.send')}</span>
                  </motion.button>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium text-[#111114] dark:text-white bg-[#F4F4F5] dark:bg-[#1A1A21] hover:bg-[#E4E4E7] dark:hover:bg-[#24242E] rounded-lg transition-colors whitespace-nowrap min-w-0 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t('contact.form.copyDraft')}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
  );
}

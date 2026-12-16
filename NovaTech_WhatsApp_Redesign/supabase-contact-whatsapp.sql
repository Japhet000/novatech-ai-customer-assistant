-- Optional: update any matching contact FAQ for this NovaTech demo business.
-- The frontend also prioritizes WhatsApp locally, so this is not required for the
-- contact response to work.
UPDATE public.faqs
SET
  answer_fr = 'Contactez-nous directement sur WhatsApp : +1 683-868-1080 — https://wa.me/16838681080',
  answer_en = 'Contact us directly on WhatsApp: +1 683-868-1080 — https://wa.me/16838681080'
WHERE business_id = '8c35e5ab-83dd-4a05-8682-9b44b1ae2c81'
  AND (
    question_fr ILIKE '%contact%'
    OR question_en ILIKE '%contact%'
  );

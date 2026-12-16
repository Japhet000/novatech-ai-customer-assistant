-- NovaTech: update the contact FAQ to WhatsApp.
-- This SQL is optional for the new frontend: contact questions are handled
-- locally first, so an old email FAQ cannot override the WhatsApp response.
UPDATE public.faqs
SET
  answer_fr = 'Vous pouvez nous contacter directement sur WhatsApp au +1 683-868-1080 : https://wa.me/16838681080',
  answer_en = 'You can contact us directly on WhatsApp at +1 683-868-1080: https://wa.me/16838681080'
WHERE business_id = '8c35e5ab-83dd-4a05-8682-9b44b1ae2c81'
  AND (
    question_fr ILIKE '%contacter%'
    OR question_en ILIKE '%contact%'
  );

-- Keep the demo email field out of the public contact experience.
-- The frontend no longer reads contact_email.

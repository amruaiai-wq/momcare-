-- =====================================================
-- MomCare+ Seed Data
-- Run this after schema.sql to populate initial content
-- =====================================================

-- =====================================================
-- MILESTONES: 4-6 Months
-- =====================================================

-- Physical Development
INSERT INTO public.milestones (id, category, age_range_start_months, age_range_end_months, is_red_flag, sort_order)
VALUES 
  ('m4-6-phys-1', 'physical', 4, 6, false, 1),
  ('m4-6-phys-2', 'physical', 4, 6, false, 2),
  ('m4-6-phys-3', 'physical', 4, 6, false, 3),
  ('m4-6-phys-4', 'physical', 4, 6, false, 4);

INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES 
  ('m4-6-phys-1', 'th', 'พลิกตัวได้', 'ลูกน้อยสามารถพลิกตัวจากท่าคว่ำเป็นท่านอนหงายได้', 'ให้ลูกนอนคว่ำบนพื้นที่นุ่มและปลอดภัย คอยดูแลใกล้ชิดเสมอ'),
  ('m4-6-phys-1', 'en', 'Rolls over', 'Baby can roll from tummy to back', 'Place baby on a soft, safe surface for tummy time. Always supervise closely.'),
  
  ('m4-6-phys-2', 'th', 'นั่งได้เมื่อมีคนพยุง', 'สามารถนั่งได้เมื่อมีหมอนหรือมือรองรับ', 'ใช้หมอนนุ่มๆ รองรอบตัวลูกเพื่อป้องกันการล้ม'),
  ('m4-6-phys-2', 'en', 'Sits with support', 'Can sit when supported by pillows or hands', 'Use soft pillows around baby to prevent falls.'),
  
  ('m4-6-phys-3', 'th', 'เอื้อมมือคว้าของ', 'เอื้อมมือและคว้าสิ่งของด้วยมือทั้งสองข้าง', 'วางของเล่นสีสันสดใสใกล้ลูกเพื่อกระตุ้นให้เอื้อมคว้า'),
  ('m4-6-phys-3', 'en', 'Reaches for objects', 'Reaches and grasps objects with both hands', 'Place colorful toys within reach to encourage grabbing.'),
  
  ('m4-6-phys-4', 'th', 'นำของเข้าปาก', 'นำสิ่งของเข้าปากเพื่อสำรวจ', 'ตรวจสอบว่าของเล่นไม่มีชิ้นส่วนเล็กที่อาจหลุดเข้าคอได้');
INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES ('m4-6-phys-4', 'en', 'Mouths objects', 'Brings objects to mouth to explore', 'Ensure toys have no small parts that could be a choking hazard.');

-- Cognitive Development
INSERT INTO public.milestones (id, category, age_range_start_months, age_range_end_months, is_red_flag, sort_order)
VALUES 
  ('m4-6-cog-1', 'cognitive', 4, 6, false, 1),
  ('m4-6-cog-2', 'cognitive', 4, 6, false, 2),
  ('m4-6-cog-3', 'cognitive', 4, 6, false, 3);

INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES 
  ('m4-6-cog-1', 'th', 'จำใบหน้าคนคุ้นเคยได้', 'จำใบหน้าพ่อแม่และคนในครอบครัวได้', 'ใช้เวลาอยู่กับลูกมากๆ พูดคุยและยิ้มให้บ่อยๆ'),
  ('m4-6-cog-1', 'en', 'Recognizes familiar faces', 'Recognizes parents and family members', 'Spend quality time with baby, talk and smile often.'),
  
  ('m4-6-cog-2', 'th', 'ตอบสนองต่อน้ำเสียง', 'ตอบสนองต่ออารมณ์ในน้ำเสียง เช่น ยิ้มเมื่อได้ยินเสียงดีใจ', 'ใช้น้ำเสียงอบอุ่นและสนุกสนานเมื่อพูดกับลูก'),
  ('m4-6-cog-2', 'en', 'Responds to emotions', 'Responds to emotions in voices - smiles at happy tones', 'Use warm and playful tones when talking to baby.'),
  
  ('m4-6-cog-3', 'th', 'ชอบส่องกระจก', 'สนุกกับการมองตัวเองในกระจก', 'ให้ลูกมองกระจกที่ปลอดภัย พูดคุยเกี่ยวกับสิ่งที่เห็น');
INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES ('m4-6-cog-3', 'en', 'Enjoys mirror', 'Enjoys looking at self in mirror', 'Let baby look at a safe mirror, talk about what they see.');

-- Speech Development
INSERT INTO public.milestones (id, category, age_range_start_months, age_range_end_months, is_red_flag, sort_order)
VALUES 
  ('m4-6-speech-1', 'speech', 4, 6, false, 1),
  ('m4-6-speech-2', 'speech', 4, 6, false, 2);

INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES 
  ('m4-6-speech-1', 'th', 'ส่งเสียงอ้อแอ้', 'ส่งเสียงอ้อแอ้ด้วยเสียงพยัญชนะ เช่น "บา-บา" "มา-มา"', 'พูดโต้ตอบกับลูกเมื่อลูกส่งเสียง ทำเสียงตามลูก'),
  ('m4-6-speech-1', 'en', 'Babbles', 'Babbles with consonant sounds like "ba-ba", "ma-ma"', 'Respond when baby babbles, repeat their sounds back.'),
  
  ('m4-6-speech-2', 'th', 'ตอบสนองเมื่อเรียกชื่อ', 'หันมองเมื่อได้ยินชื่อตัวเอง', 'เรียกชื่อลูกบ่อยๆ ในน้ำเสียงที่อบอุ่น');
INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES ('m4-6-speech-2', 'en', 'Responds to name', 'Turns to look when hearing own name', 'Call baby''s name often in a warm tone.');

-- Red Flags
INSERT INTO public.milestones (id, category, age_range_start_months, age_range_end_months, is_red_flag, sort_order)
VALUES 
  ('m4-6-red-1', 'physical', 4, 6, true, 100),
  ('m4-6-red-2', 'cognitive', 4, 6, true, 100),
  ('m4-6-red-3', 'speech', 4, 6, true, 100);

INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES 
  ('m4-6-red-1', 'th', 'ไม่ตั้งศีรษะได้มั่นคง', 'ไม่สามารถตั้งศีรษะได้มั่นคงเมื่อนั่งโดยมีคนพยุง', 'ควรปรึกษาแพทย์หากลูกยังไม่สามารถควบคุมศีรษะได้'),
  ('m4-6-red-1', 'en', 'Cannot hold head steady', 'Cannot hold head steady when sitting supported', 'Consult a doctor if baby cannot control head movement.'),
  
  ('m4-6-red-2', 'th', 'ไม่ยิ้มตอบ', 'ไม่ยิ้มให้คนหรือไม่แสดงความรักใคร่', 'ควรปรึกษากุมารแพทย์หากลูกไม่ตอบสนองต่อการยิ้ม'),
  ('m4-6-red-2', 'en', 'Does not smile', 'Does not smile at people or show affection', 'Consult a pediatrician if baby doesn''t respond to smiles.'),
  
  ('m4-6-red-3', 'th', 'ไม่ส่งเสียงเลย', 'ไม่ส่งเสียงอ้อแอ้หรือตอบสนองต่อเสียง', 'ควรตรวจการได้ยินหากลูกไม่ตอบสนองต่อเสียง');
INSERT INTO public.milestone_translations (milestone_id, language_code, title, description, tips)
VALUES ('m4-6-red-3', 'en', 'No sounds', 'Does not babble or respond to sounds', 'Consider hearing test if baby doesn''t respond to sounds.');

-- =====================================================
-- CHECKLISTS: Hospital Bag
-- =====================================================

INSERT INTO public.checklists (id, type, stage, sort_order)
VALUES ('hospital-bag', 'hospital_bag', 'trimester-3', 1);

INSERT INTO public.checklist_translations (checklist_id, language_code, title, description)
VALUES 
  ('hospital-bag', 'th', 'กระเป๋าคลอด', 'สิ่งของที่ต้องเตรียมไปโรงพยาบาลเมื่อถึงเวลาคลอด'),
  ('hospital-bag', 'en', 'Hospital Bag', 'Items to prepare for your hospital delivery');

-- Hospital bag items
INSERT INTO public.checklist_items (id, checklist_id, sort_order, is_essential)
VALUES 
  ('hb-1', 'hospital-bag', 1, true),
  ('hb-2', 'hospital-bag', 2, true),
  ('hb-3', 'hospital-bag', 3, true),
  ('hb-4', 'hospital-bag', 4, true),
  ('hb-5', 'hospital-bag', 5, false),
  ('hb-6', 'hospital-bag', 6, false),
  ('hb-7', 'hospital-bag', 7, true),
  ('hb-8', 'hospital-bag', 8, false);

INSERT INTO public.checklist_item_translations (item_id, language_code, title, notes)
VALUES 
  ('hb-1', 'th', 'บัตรประชาชน/พาสปอร์ต', 'เอกสารสำคัญสำหรับลงทะเบียน'),
  ('hb-1', 'en', 'ID Card/Passport', 'Important documents for registration'),
  
  ('hb-2', 'th', 'บัตรประกันสุขภาพ', 'บัตรประกันสังคมหรือประกันสุขภาพเอกชน'),
  ('hb-2', 'en', 'Health Insurance Card', 'Social security or private insurance card'),
  
  ('hb-3', 'th', 'สมุดฝากครรภ์', 'บันทึกการตรวจครรภ์ตลอดการตั้งครรภ์'),
  ('hb-3', 'en', 'Prenatal Care Book', 'Record of prenatal checkups'),
  
  ('hb-4', 'th', 'เสื้อผ้าคุณแม่', 'เสื้อผ้าสบายๆ สำหรับหลังคลอด 2-3 ชุด'),
  ('hb-4', 'en', 'Mom''s Clothes', 'Comfortable clothes for after delivery, 2-3 sets'),
  
  ('hb-5', 'th', 'ชุดเด็กแรกเกิด', 'เสื้อผ้าเด็ก 2-3 ชุด ผ้าห่ม หมวก'),
  ('hb-5', 'en', 'Newborn Clothes', '2-3 baby outfits, blanket, hat'),
  
  ('hb-6', 'th', 'ผ้าอ้อม', 'ผ้าอ้อมเด็กแรกเกิดหรือผ้าอ้อมสำเร็จรูป'),
  ('hb-6', 'en', 'Diapers', 'Newborn diapers or cloth diapers'),
  
  ('hb-7', 'th', 'ของใช้ส่วนตัว', 'แปรงสีฟัน ยาสีฟัน สบู่ แชมพู'),
  ('hb-7', 'en', 'Toiletries', 'Toothbrush, toothpaste, soap, shampoo'),
  
  ('hb-8', 'th', 'เครื่องชาร์จโทรศัพท์', 'อย่าลืมที่ชาร์จสำหรับติดต่อครอบครัว'),
  ('hb-8', 'en', 'Phone Charger', 'Don''t forget charger for contacting family');

-- =====================================================
-- VACCINATIONS
-- =====================================================

INSERT INTO public.vaccinations (id, age_months, sort_order)
VALUES 
  ('vac-birth', 0, 1),
  ('vac-2m', 2, 2),
  ('vac-4m', 4, 3),
  ('vac-6m', 6, 4),
  ('vac-9m', 9, 5),
  ('vac-12m', 12, 6);

INSERT INTO public.vaccination_translations (vaccination_id, language_code, name, description)
VALUES 
  ('vac-birth', 'th', 'วัคซีนตับอักเสบบี (เข็ม 1) + BCG', 'ฉีดทันทีหลังคลอด'),
  ('vac-birth', 'en', 'Hepatitis B (Dose 1) + BCG', 'Given immediately after birth'),
  
  ('vac-2m', 'th', 'DTP-HB-Hib + OPV + Rota', 'วัคซีนรวม 5 โรค + โปลิโอ + โรต้า'),
  ('vac-2m', 'en', 'DTP-HB-Hib + OPV + Rota', 'Pentavalent + Polio + Rotavirus'),
  
  ('vac-4m', 'th', 'DTP-HB-Hib + OPV + Rota (เข็ม 2)', 'เข็มที่ 2'),
  ('vac-4m', 'en', 'DTP-HB-Hib + OPV + Rota (Dose 2)', 'Second dose'),
  
  ('vac-6m', 'th', 'DTP-HB-Hib + OPV + Rota (เข็ม 3)', 'เข็มที่ 3'),
  ('vac-6m', 'en', 'DTP-HB-Hib + OPV + Rota (Dose 3)', 'Third dose'),
  
  ('vac-9m', 'th', 'วัคซีนหัด-คางทูม-หัดเยอรมัน (MMR)', 'เข็มแรก'),
  ('vac-9m', 'en', 'MMR Vaccine', 'First dose'),
  
  ('vac-12m', 'th', 'วัคซีนไข้สมองอักเสบเจอี', 'Japanese Encephalitis vaccine'),
  ('vac-12m', 'en', 'Japanese Encephalitis Vaccine', 'JE vaccine');

-- =====================================================
-- SAMPLE ARTICLE
-- =====================================================

INSERT INTO public.articles (id, slug, category, stage, is_published, published_at)
VALUES ('art-t1-overview', 'first-trimester-guide', 'pregnancy', 'trimester-1', true, NOW());

INSERT INTO public.article_translations (article_id, language_code, title, excerpt, content, meta_description)
VALUES 
  ('art-t1-overview', 'th', 
   'คู่มือไตรมาสแรก: สัปดาห์ที่ 1-12',
   'ทุกสิ่งที่คุณแม่ตั้งครรภ์ควรรู้ในช่วงไตรมาสแรก',
   '## ยินดีต้อนรับสู่ไตรมาสแรก

ขอแสดงความยินดีกับการตั้งครรภ์ของคุณ! ไตรมาสแรกเป็นช่วงเวลาที่น่าตื่นเต้น เพราะลูกน้อยของคุณกำลังพัฒนาอย่างรวดเร็ว

### พัฒนาการของลูกน้อย

เมื่อสิ้นสุดสัปดาห์ที่ 12 ลูกน้อยจะโตจากเซลล์เดียวเป็นขนาดประมาณ 5 เซนติเมตร หัวใจเริ่มเต้นในสัปดาห์ที่ 5-6

### การเปลี่ยนแปลงของร่างกาย

- **อ่อนเพลีย** - ร่างกายกำลังทำงานหนัก
- **แพ้ท้อง** - อาการคลื่นไส้อาจเกิดขึ้นได้ตลอดทั้งวัน
- **เต้านมเปลี่ยนแปลง** - เจ็บและขยายเล็กน้อยเป็นเรื่องปกติ

### คำแนะนำด้านโภชนาการ

- ทานวิตามินบำรุงครรภ์ที่มีกรดโฟลิก
- กินอาหารที่มีโปรตีนสูง
- ดื่มน้ำอย่างน้อย 8-10 แก้วต่อวัน',
   'คู่มือครบถ้วนสำหรับคุณแม่ตั้งครรภ์ในไตรมาสแรก'),
   
  ('art-t1-overview', 'en',
   'First Trimester Guide: Weeks 1-12',
   'Everything expecting mothers need to know about the first trimester',
   '## Welcome to Your First Trimester

Congratulations on your pregnancy! The first trimester is an exciting time of rapid development for your baby.

### Baby Development

By the end of week 12, your baby has grown from a single cell to about 2 inches long. The heart begins beating around week 5-6.

### Body Changes

- **Fatigue** - Your body is working hard
- **Morning Sickness** - Nausea can occur any time of day
- **Breast Changes** - Tenderness and slight enlargement are normal

### Nutrition Tips

- Take prenatal vitamins with folic acid
- Eat protein-rich foods
- Stay hydrated with at least 8-10 glasses of water daily',
   'Complete guide for expecting mothers in the first trimester');

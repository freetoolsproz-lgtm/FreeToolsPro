'use strict';
/* FreeToolsPro - tools for the 45 new tools (Education, Business, Image/PDF, Developer, Daily). */
/* i18n entries from t45data.js */
const NEW45_I18N = {"en":{"cgpa-to-percent.title":"CGPA to Percentage","cgpa-to-percent.desc":"Convert a CGPA score into a percentage (CGPA x 10).","cgpa-to-percent.out":"Percentage","nav.cgpa-to-percent":"CGPA to Percentage","attendance-calculator.title":"Attendance Calculator","attendance-calculator.desc":"Calculate attendance percent and missing classes from total and attended counts.","attendance-calculator.out":"Result","nav.attendance-calculator":"Attendance Calculator","marks-percentage.title":"Marks Percentage","marks-percentage.desc":"Compute the percentage from obtained and total marks.","marks-percentage.out":"Percentage","nav.marks-percentage":"Marks Percentage","gpa-calculator.title":"GPA Calculator","gpa-calculator.desc":"Convert a GPA into a percentage and show the equivalent grade.","gpa-calculator.out":"Percentage","nav.gpa-calculator":"GPA Calculator","exam-grade-calculator.title":"Exam Grade Calculator","exam-grade-calculator.desc":"Get a letter grade from a percentage.","exam-grade-calculator.out":"Grade","nav.exam-grade-calculator":"Exam Grade Calculator","study-hours-calculator.title":"Study Hours Calculator","study-hours-calculator.desc":"Work out how many study days or weeks are needed for a target.","study-hours-calculator.out":"Days needed","nav.study-hours-calculator":"Study Hours Calculator","final-exam-marks.title":"Final Exam Marks","final-exam-marks.desc":"Add bonus to exam marks and get the final percentage.","final-exam-marks.out":"Final marks & %","nav.final-exam-marks":"Final Exam Marks","class-rank-calculator.title":"Class Rank","class-rank-calculator.desc":"Show your rank as a percentage of the class.","class-rank-calculator.out":"Rank %","nav.class-rank-calculator":"Class Rank","profit-margin.title":"Profit Margin","profit-margin.desc":"Calculate the profit margin percent from cost and revenue.","profit-margin.out":"Margin %","nav.profit-margin":"Profit Margin","break-even.title":"Break Even","break-even.desc":"Find the number of units needed to break even.","break-even.out":"Units to break even","nav.break-even":"Break Even","salary.title":"Salary","salary.desc":"Convert a monthly salary to yearly and per-day figures.","salary.out":"Yearly","nav.salary":"Salary","overtime-pay.title":"Overtime Pay","overtime-pay.desc":"Add overtime pay to a base salary.","overtime-pay.out":"Total pay","nav.overtime-pay":"Overtime Pay","electricity-bill.title":"Electricity Bill","electricity-bill.desc":"Calculate a bill from consumed units and a per-unit rate.","electricity-bill.out":"Total bill","nav.electricity-bill":"Electricity Bill","compound-interest.title":"Compound Interest","compound-interest.desc":"Future value of a deposit with monthly compounding.","compound-interest.out":"Future value","nav.compound-interest":"Compound Interest","loan-payoff.title":"Loan Payoff","loan-payoff.desc":"Months, total paid and total interest to fully repay a loan.","loan-payoff.out":"Months & interest","nav.loan-payoff":"Loan Payoff","discount.title":"Discount","discount.desc":"Apply a percentage discount to a price.","discount.out":"Final price","nav.discount":"Discount","markup.title":"Markup","markup.desc":"Add a percentage markup to a cost.","markup.out":"Selling price","nav.markup":"Markup","freelance-hourly-rate.title":"Freelance Hourly Rate","freelance-hourly-rate.desc":"Hourly rate needed to reach a target monthly income.","freelance-hourly-rate.out":"Hourly rate","nav.freelance-hourly-rate":"Freelance Hourly Rate","svg-to-png.title":"SVG to PNG","svg-to-png.desc":"Convert an SVG file to a PNG image in your browser.","svg-to-png.out":"PNG download","nav.svg-to-png":"SVG to PNG","webp-to-png.title":"WebP to PNG","webp-to-png.desc":"Convert a WebP file to a PNG image in your browser.","webp-to-png.out":"PNG download","nav.webp-to-png":"WebP to PNG","image-color-replacement.title":"Image Color Replacement","image-color-replacement.desc":"Replace every pixel close to a color with another color.","image-color-replacement.out":"Replaced image","nav.image-color-replacement":"Image Color Replacement","image-dpi-changer.title":"Image DPI Changer","image-dpi-changer.desc":"Change the DPI of an image by scaling its pixel size.","image-dpi-changer.out":"New image size","nav.image-dpi-changer":"Image DPI Changer","heic-to-jpg.title":"HEIC to JPG","heic-to-jpg.desc":"Convert a HEIC image to a JPG using the heic2any library.","heic-to-jpg.out":"JPG download","nav.heic-to-jpg":"HEIC to JPG","pdf-to-grayscale.title":"PDF to Grayscale","pdf-to-grayscale.desc":"Convert every page of a PDF to a grayscale image.","pdf-to-grayscale.out":"Grayscale images","nav.pdf-to-grayscale":"PDF to Grayscale","image-to-excel.title":"Image to Excel","image-to-excel.desc":"Read an image and export its size as CSV.","image-to-excel.out":"CSV download","nav.image-to-excel":"Image to Excel","image-metadata-editor.title":"Image Metadata Editor","image-metadata-editor.desc":"Edit the title and description of an uploaded image.","image-metadata-editor.out":"Edited image","nav.image-metadata-editor":"Image Metadata Editor","cron-generator.title":"Cron Expression Generator","cron-generator.desc":"Build a cron expression from minute, hour and other fields.","cron-generator.out":"Cron expression","nav.cron-generator":"Cron Generator","unix-timestamp.title":"Unix Timestamp Converter","unix-timestamp.desc":"Convert between Unix timestamps and dates.","unix-timestamp.out":"Result","nav.unix-timestamp":"Unix Timestamp","dns-lookup.title":"DNS Lookup","dns-lookup.desc":"Look up a hostname and list its IP addresses.","dns-lookup.out":"IP addresses","nav.dns-lookup":"DNS Lookup","ip-lookup.title":"IP Lookup","ip-lookup.desc":"Find the IP address of a host or your own IP.","ip-lookup.out":"IP address","nav.ip-lookup":"IP Lookup","user-agent-parser.title":"User Agent Parser","user-agent-parser.desc":"Extract browser, OS and device from a user agent string.","user-agent-parser.out":"Parsed info","nav.user-agent-parser":"User Agent Parser","robots-txt-generator.title":"Robots.txt Generator","robots-txt-generator.desc":"Generate a robots.txt with your rules.","robots-txt-generator.out":"robots.txt","nav.robots-txt-generator":"Robots.txt Generator","htaccess-generator.title":".htaccess Generator","htaccess-generator.desc":"Generate common Apache access rules.","htaccess-generator.out":".htaccess","nav.htaccess-generator":".htaccess Generator","html-entity-encoder.title":"HTML Entity Encoder","html-entity-encoder.desc":"Encode text as HTML entities or decode entities.","html-entity-encoder.out":"Encoded text","nav.html-entity-encoder":"HTML Entity Encoder","xml-formatter.title":"XML Formatter","xml-formatter.desc":"Format XML for readability.","xml-formatter.out":"Formatted XML","nav.xml-formatter":"XML Formatter","sql-formatter.title":"SQL Formatter","sql-formatter.desc":"Beautify SQL queries.","sql-formatter.out":"Formatted SQL","nav.sql-formatter":"SQL Formatter","youtube-thumbnail-resizer.title":"YouTube Thumbnail Resizer","youtube-thumbnail-resizer.desc":"Resize a thumbnail to a custom size.","youtube-thumbnail-resizer.out":"Resized image","nav.youtube-thumbnail-resizer":"YouTube Thumbnail Resizer","social-media-image-size-checker.title":"Social Media Image Size Checker","social-media-image-size-checker.desc":"Check an image size against common social media sizes.","social-media-image-size-checker.out":"Size check","nav.social-media-image-size-checker":"Social Media Image Size Checker","instagram-caption-formatter.title":"Instagram Caption Formatter","instagram-caption-formatter.desc":"Format a caption with one capital letter per line.","instagram-caption-formatter.out":"Formatted caption","nav.instagram-caption-formatter":"Instagram Caption Formatter","hashtag-counter.title":"Hashtag Counter","hashtag-counter.desc":"Count hashtags in a text.","hashtag-counter.out":"Hashtag count","nav.hashtag-counter":"Hashtag Counter","duplicate-text-finder.title":"Duplicate Text Finder","duplicate-text-finder.desc":"Find duplicate lines and words.","duplicate-text-finder.out":"Duplicates found","nav.duplicate-text-finder":"Duplicate Text Finder","line-break-remover.title":"Line Break Remover","line-break-remover.desc":"Remove all line breaks from text.","line-break-remover.out":"Text without line breaks","nav.line-break-remover":"Line Break Remover","reading-time-calculator.title":"Reading Time Calculator","reading-time-calculator.desc":"Estimate reading time from word count.","reading-time-calculator.out":"Reading time","nav.reading-time-calculator":"Reading Time Calculator","word-frequency-counter.title":"Word Frequency Counter","word-frequency-counter.desc":"Count how often each word appears.","word-frequency-counter.out":"Word frequencies","nav.word-frequency-counter":"Word Frequency Counter","time-zone-meeting-planner.title":"Time Zone Meeting Planner","time-zone-meeting-planner.desc":"Plan a meeting across two time zones.","time-zone-meeting-planner.out":"Meeting times","nav.time-zone-meeting-planner":"Time Zone Meeting Planner"},"hi":{"cgpa-to-percent.title":"CGPA प्रतिशत","cgpa-to-percent.desc":"CGPA کی نقل کریں کا فیصد (CGPA x 10)۔","cgpa-to-percent.out":"فیصدیہ","nav.cgpa-to-percent":"CGPA प्रतिशत","attendance-calculator.title":"حضور کیلکولیٹر","attendance-calculator.desc":"کل اور حاضر شدہ تعداد سے حضور فیصد اور گم شدہ کلاس تعداد نکالیں۔","attendance-calculator.out":"نتیجہ","nav.attendance-calculator":"حضور کیلکولیٹر","marks-percentage.title":"مارکس فیصد","marks-percentage.desc":"حاصل شدہ اور کل مارکس سے فیصد نکالیں۔","marks-percentage.out":"فیصدیہ","nav.marks-percentage":"مارکس فیصد","gpa-calculator.title":"GPA کیلکولیٹر","gpa-calculator.desc":"GPA کو فیصد میں تبدیل کریں اور معادل زمرے دکھائیں۔","gpa-calculator.out":"فیصدیہ","nav.gpa-calculator":"GPA کیلکولیٹر","exam-grade-calculator.title":"امتحان زمرہ کیلکولیٹر","exam-grade-calculator.desc":"فیصد سے حرف زمرہ حاصل کریں۔","exam-grade-calculator.out":"زمرہ","nav.exam-grade-calculator":"امتحان زمرہ کیلکولیٹر","study-hours-calculator.title":"مشق ساعت کیلکولیٹر","study-hours-calculator.desc":"کام کے لیے ضروری دن یا ہفتے نکالیں۔","study-hours-calculator.out":"ضروری دن","nav.study-hours-calculator":"مشق ساعت کیلکولیٹر","final-exam-marks.title":"حتمی مارکس","final-exam-marks.desc":"حتمی مارکس اور فیصد حاصل کریں۔","final-exam-marks.out":"حتمی مارکس و فیصد","nav.final-exam-marks":"حتمی مارکس","class-rank-calculator.title":"کلاس رینک","class-rank-calculator.desc":"کلاس کے فیصد میں رینک دکھائیں۔","class-rank-calculator.out":"رینک فیصد","nav.class-rank-calculator":"کلاس رینک","profit-margin.title":"लाभ मार्जिन","profit-margin.desc":"خسارت اور آمدنی سے لابلیت فیصد نکالیں۔","profit-margin.out":"لابلیت فیصد","nav.profit-margin":"लाभ मार्जिन","break-even.title":"براؤس این","break-even.desc":"براؤس این کے لیے ضروری یونٹ تعداد نکالیں۔","break-even.out":"براؤس این کے یونٹ","nav.break-even":"براؤس این","salary.title":"वेतन","salary.desc":"ماہانہ वेतन کو سالانہ اور روزانہ میں تبدیل کریں۔","salary.out":"سالانہ","nav.salary":"वेतन","overtime-pay.title":"اوور ٹائم تنخواہ","overtime-pay.desc":"بنیادی تنخواہ میں اوور ٹائم کی رقم شامل کریں۔","overtime-pay.out":"کل معاوضت","nav.overtime-pay":"اوور ٹائم تنخواہ","electricity-bill.title":"बिजली बिल","electricity-bill.desc":"استعمال شدہ یونٹ اور فی لی واحد شرح سے بل حساب کریں۔","electricity-bill.out":"کل بل","nav.electricity-bill":"बिजली बिल","compound-interest.title":"مرکب سود","compound-interest.desc":"ماہانہ ترکیب کے ساتھ جمع سود کی مستقبل قدر۔","compound-interest.out":"مستقبل قدر","nav.compound-interest":"مرکب سود","loan-payoff.title":"قرض کی تسویہ","loan-payoff.desc":"قرض اور سود کے ساتھ مکمل تسویہ کے ماہ اور کل اخراج۔","loan-payoff.out":"ماہ اور سود","nav.loan-payoff":"قرض کی تسویہ","discount.title":"ڈسکاؤنٹ","discount.desc":"قیمت پر درجہ فیصدی خصم لگائیں۔","discount.out":"حتمی قیمت","nav.discount":"ڈسکاؤنٹ","markup.title":"مارک اپ","markup.desc":"خسارت پر درجہ فیصدی مارک اضافہ کریں۔","markup.out":"فروش قیمت","nav.markup":"مارک اپ","freelance-hourly-rate.title":"فریلانس ساعتی ریٹ","freelance-hourly-rate.desc":"ٹارگٹ ماہانہ آمدنی تک جائے کے لیے ساعتی ریٹ۔","freelance-hourly-rate.out":"ساعتی ریٹ","nav.freelance-hourly-rate":"فریلانس ساعتی ریٹ","svg-to-png.title":"SVG से PNG","svg-to-png.desc":"SVG فائل کو آپ کے براؤزر میں PNG میں تبدیل کریں۔","svg-to-png.out":"PNG ڈاؤن لوڈ","nav.svg-to-png":"SVG से PNG","webp-to-png.title":"WebP से PNG","webp-to-png.desc":"WebP فائل کو آپ کے براؤزر میں PNG میں تبدیل کریں۔","webp-to-png.out":"PNG ڈاؤن لوڈ","nav.webp-to-png":"WebP से PNG","image-color-replacement.title":"تصویر رنگ کا تبدیل","image-color-replacement.desc":"ایک رنگ کے قریب والے تمام پکسل کو دوسرے رنگ سے تبدیل کریں۔","image-color-replacement.out":"تبدیل شدہ تصویر","nav.image-color-replacement":"تصویر رنگ کا تبدیل","image-dpi-changer.title":"تصویر DPI تبدیل","image-dpi-changer.desc":"تصویر کی DPI بدلنے کے لیے اس کی پکسل سائز کو تبدیل کریں۔","image-dpi-changer.out":"نیا تصویر سائز","nav.image-dpi-changer":"تصویر DPI تبدیل","heic-to-jpg.title":"HEIC से JPG","heic-to-jpg.desc":"heic2any لائبریری کے ساتھ HEIC فائل کو JPG میں تبدیل کریں۔","heic-to-jpg.out":"JPG ڈاؤن لوڈ","nav.heic-to-jpg":"HEIC से JPG","pdf-to-grayscale.title":"PDF से گرےزی","pdf-to-grayscale.desc":"PDF کی ہر صفحہ کو گرےزی تصویر میں تبدیل کریں۔","pdf-to-grayscale.out":"گرےزی تصاویر","nav.pdf-to-grayscale":"PDF से گرےزی","image-to-excel.title":"تصویر سے ایکسل","image-to-excel.desc":"تصویر کو پڑھ کر اس کی سائز CSV میں ایکسپورٹ کریں۔","image-to-excel.out":"CSV ڈاؤن لوڈ","nav.image-to-excel":"تصویر سے ایکسل","image-metadata-editor.title":"تصویر میٹا ڈیٹر","image-metadata-editor.desc":"اپ لوڈ کی تصویر کا عنوان اور تفصیل ایڈیٹ کریں۔","image-metadata-editor.out":"تبدیل شدہ تصویر","nav.image-metadata-editor":"تصویر میٹا ڈیٹر","cron-generator.title":"کرون جنریٹر","cron-generator.desc":"دقیقہ، گھر اور دیگر فیلڈس سے کرون ایکسپریشن بنائیں۔","cron-generator.out":"کرون ایکسپریشن","nav.cron-generator":"کرون جنریٹر","unix-timestamp.title":"یونکس ٹائم اسٹمپ","unix-timestamp.desc":"یونکس ٹائم اسٹمپ اور تاریخ کے درمیان تبدیل کریں۔","unix-timestamp.out":"نتیجہ","nav.unix-timestamp":"یونکس ٹائم اسٹمپ","dns-lookup.title":"DNS تلاش","dns-lookup.desc":"ایک ہوس ٹائم پتہ دیں اور اس کے آئی ایس فہرست کریں۔","dns-lookup.out":"آئی ایس","nav.dns-lookup":"DNS تلاش","ip-lookup.title":"IP تلاش","ip-lookup.desc":"ایک ہوس کی IP یا اپ کی IP تلاش کریں۔","ip-lookup.out":"IP پتہ","nav.ip-lookup":"IP تلاش","user-agent-parser.title":"یوزر ایجنسی پارسر","user-agent-parser.desc":"یوزر ایجنسی سے براؤزر، OS اور ڈیویس نکالیں۔","user-agent-parser.out":"پارسڈ معلومات","nav.user-agent-parser":"یوزر ایجنسی پارسر","robots-txt-generator.title":"Robots.txt جنریٹر","robots-txt-generator.desc":"اپنی اصولوں کے ساتھ robots.txt بنائیں۔","robots-txt-generator.out":"Robots.txt","nav.robots-txt-generator":"Robots.txt جنریٹر","htaccess-generator.title":".htaccess جنریٹر","htaccess-generator.desc":"عام Apache رسائی اصول بنائیں۔","htaccess-generator.out":".htaccess","nav.htaccess-generator":".htaccess جنریٹر","html-entity-encoder.title":"HTML Entity کی نمائندگی","html-entity-encoder.desc":"متن کو HTML Entities میں ترام بنائیں یا Entities کو دکھائیں۔","html-entity-encoder.out":"ترام شدہ متن","nav.html-entity-encoder":"HTML Entity کی نمائندگی","xml-formatter.title":"XML فارمیٹر","xml-formatter.desc":"XML کو پڑھنے کے لیے صاف کریں۔","xml-formatter.out":"منظم XML","nav.xml-formatter":"XML فارمیٹر","sql-formatter.title":"SQL فارمیٹر","sql-formatter.desc":"SQL استعمالات کو خوبصورت کریں۔","sql-formatter.out":"منظم SQL","nav.sql-formatter":"SQL فارمیٹر","youtube-thumbnail-resizer.title":"YouTube ٹیمپلیٹ ریزائلر","youtube-thumbnail-resizer.desc":"ٹیمپلیٹ کو مخصوص سائز تبدیل کریں۔","youtube-thumbnail-resizer.out":"تبدیل شدہ تصویر","nav.youtube-thumbnail-resizer":"YouTube ٹیمپلیٹ ریزائلر","social-media-image-size-checker.title":"سوشل میڈیا تصویر سائز چیکر","social-media-image-size-checker.desc":"عام سوشل میڈیا سائزوں سے تصویر کی سائز چیک کریں۔","social-media-image-size-checker.out":"سائز چیک","nav.social-media-image-size-checker":"سوشل میڈیا تصویر سائز چیکر","instagram-caption-formatter.title":"انسٹاگرام کی کیپشن فارمیٹر","instagram-caption-formatter.desc":"کمیپشن ہر لائن پر ایک بڑا حرف سے فارمیٹ کریں۔","instagram-caption-formatter.out":"منظم کیپشن","nav.instagram-caption-formatter":"انسٹاگرام کی کیپشن فارمیٹر","hashtag-counter.title":"ہیش ٹیڈ کاؤنٹر","hashtag-counter.desc":"ایک متن میں ہیش ٹیڈ کاؤنٹر کریں۔","hashtag-counter.out":"ہیش ٹیڈ تعداد","nav.hashtag-counter":"ہیش ٹیڈ کاؤنٹر","duplicate-text-finder.title":"ڈپلیکٹ ٹیکس فائڈر","duplicate-text-finder.desc":"تکراری لائنیں اور الفاظ تلاش کریں۔","duplicate-text-finder.out":"ٹکھارے ملیں","nav.duplicate-text-finder":"ڈپلیکٹ ٹیکس فائڈر","line-break-remover.title":"لائن بریکر ہٹانے والا","line-break-remover.desc":"متن سے تمام لائین بریک ہٹا دیں۔","line-break-remover.out":"لائین بریک بغیر متن","nav.line-break-remover":"لائن بریکر ہٹانے والا","reading-time-calculator.title":"پڑھنے کا وقت کیلکولیٹر","reading-time-calculator.desc":"الفاظ کی تعداد سے پڑھنے کا وقت تقریباً۔","reading-time-calculator.out":"پڑھنے کا وقت","nav.reading-time-calculator":"پڑھنے کا وقت کیلکولیٹر","word-frequency-counter.title":"لفظی فریکوئنسی کاؤنٹر","word-frequency-counter.desc":"ہر لفظ کی بار کی گنتی نکالیں۔","word-frequency-counter.out":"لفظی بار","nav.word-frequency-counter":"لفظی فریکوئنسی کاؤنٹر","time-zone-meeting-planner.title":"ٹائم زون میٹنگ پلانر","time-zone-meeting-planner.desc":"دو ٹائم زونز کے درمیان میٹنگ منصوبہ بنائیں۔","time-zone-meeting-planner.out":"ملاقاتی وقت","nav.time-zone-meeting-planner":"ٹائم زون میٹنگ پلانر"},"ur":{"cgpa-to-percent.title":"CGPA فیصد","cgpa-to-percent.desc":"CGPA کی فیصد میں تبدیل کریں (CGPA x 10)۔","cgpa-to-percent.out":"فیصدیہ","nav.cgpa-to-percent":"CGPA فیصد","attendance-calculator.title":"حاضری کیلکولیٹر","attendance-calculator.desc":"کل اور حاضر شدہ تعداد سے حضور فیصد اور گم شدہ کلاس تعداد نکالیں۔","attendance-calculator.out":"نتیجہ","nav.attendance-calculator":"حاضری کیلکولیٹر","marks-percentage.title":"مارکس فیصد","marks-percentage.desc":"حاصل شدہ اور کل مارکس سے فیصد نکالیں۔","marks-percentage.out":"فیصدیہ","nav.marks-percentage":"مارکس فیصد","gpa-calculator.title":"حاسبة GPA","gpa-calculator.desc":"GPA کو فیصد میں تبدیل کریں اور معادل زمرہ دکھائیں۔","gpa-calculator.out":"فیصدیہ","nav.gpa-calculator":"حاسبة GPA","exam-grade-calculator.title":"حاسبة زمرہ امتحان","exam-grade-calculator.desc":"فیصد سے حرف زمرہ حاصل کریں۔","exam-grade-calculator.out":"زمرہ","nav.exam-grade-calculator":"حاسبة زمرہ امتحان","study-hours-calculator.title":"مشق ساعت کیلکولیٹر","study-hours-calculator.desc":"کام کے لیے ضروری دن یا ہفتے نکالیں۔","study-hours-calculator.out":"ضروری دن","nav.study-hours-calculator":"مشق ساعت کیلکولیٹر","final-exam-marks.title":"حتمی مارکس","final-exam-marks.desc":"حتمی مارکس اور فیصد حاصل کریں۔","final-exam-marks.out":"حتمی مارکس و فیصد","nav.final-exam-marks":"حتمی مارکس","class-rank-calculator.title":"کلاس رینک","class-rank-calculator.desc":"کلاس کے فیصد میں رینک دکھائیں۔","class-rank-calculator.out":"رینک فیصد","nav.class-rank-calculator":"کلاس رینک","profit-margin.title":"ربح مارژن","profit-margin.desc":"خسارت اور آمدنی سے لابلیت فیصد نکالیں۔","profit-margin.out":"لابلیت فیصد","nav.profit-margin":"ربح مارژن","break-even.title":"براؤس این","break-even.desc":"براؤس این کے لیے ضروری یونٹ تعداد نکالیں۔","break-even.out":"براؤس این کے یونٹ","nav.break-even":"براؤس این","salary.title":"مزدوری","salary.desc":"مزدوری میں تبدیل کر سالانہ اور روزانہ۔","salary.out":"سالانہ","nav.salary":"مزدوری","overtime-pay.title":"اوور ٹائم تنخواہ","overtime-pay.desc":"بنیادی تنخواہ میں اوور ٹائم کی رقم شامل کریں۔","overtime-pay.out":"کل معاوضت","nav.overtime-pay":"اوور ٹائم تنخواہ","electricity-bill.title":"بل تال","electricity-bill.desc":"مقدار استعمال شدہ اور فی یونٹ شرح سے بل محاسبہ کریں۔","electricity-bill.out":"کل بل","nav.electricity-bill":"بل تال","compound-interest.title":"سود مرکب","compound-interest.desc":"مستقبل قدر جمع سود کے ساتھ ماہانہ ترکیب۔","compound-interest.out":"مستقبل قدر","nav.compound-interest":"سود مرکب","loan-payoff.title":"تسویہ قرض","loan-payoff.desc":"ماہ اور کل اخراج سے تسویہ مکمل۔","loan-payoff.out":"ماہ اور سود","nav.loan-payoff":"تسویہ قرض","discount.title":"ڈسکاؤنٹ","discount.desc":"قیمت پر درجہ فیصدی خصم لگائیں۔","discount.out":"حتمی قیمت","nav.discount":"ڈسکاؤنٹ","markup.title":"مارک اپ","markup.desc":"خسارت پر درجہ فیصدی مارک اضافہ کریں۔","markup.out":"فروش قیمت","nav.markup":"مارک اپ","freelance-hourly-rate.title":"نظام منیجر ساعتی ریٹ","freelance-hourly-rate.desc":"ہدف ماہانہ آمدنی تک جائے کے لیے ساعتی ریٹ۔","freelance-hourly-rate.out":"ساعتی ریٹ","nav.freelance-hourly-rate":"نظام منیجر ساعتی ریٹ","svg-to-png.title":"SVG سے PNG","svg-to-png.desc":"SVG فائل کو آپ کے براؤزر میں PNG میں تبدیل کریں۔","svg-to-png.out":"PNG ڈاؤن لوڈ","nav.svg-to-png":"SVG سے PNG","webp-to-png.title":"WebP سے PNG","webp-to-png.desc":"WebP فائل کو آپ کے براؤزر میں PNG میں تبدیل کریں۔","webp-to-png.out":"PNG ڈاؤن لوڈ","nav.webp-to-png":"WebP سے PNG","image-color-replacement.title":"تبدیل رنگ تصویر","image-color-replacement.desc":"ہر پکسل جو ایک رنگ کے قریب ہو اسے دوسرے رنگ سے تبدیل کریں۔","image-color-replacement.out":"تبدیل شدہ تصویر","nav.image-color-replacement":"تبدیل رنگ تصویر","image-dpi-changer.title":"تصویر DPI تبدیل","image-dpi-changer.desc":"تبدیل DPI تصویر کے لیے اس کی پکسل سائز تبدیل کریں۔","image-dpi-changer.out":"نیا تصویر سائز","nav.image-dpi-changer":"تصویر DPI تبدیل","heic-to-jpg.title":"HEIC سے JPG","heic-to-jpg.desc":"heic2any لائبریری سے HEIC فائل کو JPG میں تبدیل کریں۔","heic-to-jpg.out":"JPG ڈاؤن لوڈ","nav.heic-to-jpg":"HEIC سے JPG","pdf-to-grayscale.title":"PDF سے گرےزی","pdf-to-grayscale.desc":"هر صفحه PDF کو تصویر رمزیک تبدیل کریں۔","pdf-to-grayscale.out":"گرےزی تصاویر","nav.pdf-to-grayscale":"PDF سے گرےزی","image-to-excel.title":"تصویر سے ایکسل","image-to-excel.desc":"تصویر کو پڑھ کر اس کی سائز CSV میں ایکسپورٹ کریں۔","image-to-excel.out":"CSV ڈاؤن لوڈ","nav.image-to-excel":"تصویر سے ایکسل","image-metadata-editor.title":"تصویر میٹا ایڈیٹر","image-metadata-editor.desc":"صورت فلوڈ شدہ تصویر کا عنوان اور تفصیل ایڈیٹ کریں۔","image-metadata-editor.out":"تبدیل شدہ تصویر","nav.image-metadata-editor":"تصویر میٹا ایڈیٹر","cron-generator.title":"کرون جنریٹر","cron-generator.desc":"دقیقہ، گھر اور دیگر فیلڈس سے کرون ایکسپریشن بنائیں۔","cron-generator.out":"کرون ایکسپریشن","nav.cron-generator":"کرون جنریٹر","unix-timestamp.title":"یونکس ٹائم اسٹمپ","unix-timestamp.desc":"یونکس ٹائم اسٹمپ اور تاریخ کے درمیان تبدیل کریں۔","unix-timestamp.out":"نتیجہ","nav.unix-timestamp":"یونکس ٹائم اسٹمپ","dns-lookup.title":"تلاش DNS","dns-lookup.desc":"ایک ہوس ٹائم پتہ دیں اور اس کے IP فہرست کریں۔","dns-lookup.out":"IP فہرست","nav.dns-lookup":"تلاش DNS","ip-lookup.title":"تلاش IP","ip-lookup.desc":"ایک ہوس کی IP یا آپ کی IP تلاش کریں۔","ip-lookup.out":"IP پتہ","nav.ip-lookup":"تلاش IP","user-agent-parser.title":"یوزر ایجنسی پارسر","user-agent-parser.desc":"User Agent سے براؤزر، OS اور ڈیویس نکالیں۔","user-agent-parser.out":"پارسڈ معلومات","nav.user-agent-parser":"یوزر ایجنسی پارسر","robots-txt-generator.title":"Robots.txt جنریٹر","robots-txt-generator.desc":"اپنی قواعد کے ساتھ robots.txt بنائیں۔","robots-txt-generator.out":"Robots.txt","nav.robots-txt-generator":"Robots.txt جنریٹر","htaccess-generator.title":".htaccess جنریٹر","htaccess-generator.desc":"عام Apache رسائی قواعد بنائیں۔","htaccess-generator.out":".htaccess","nav.htaccess-generator":".htaccess جنریٹر","html-entity-encoder.title":"HTML Entity ان کوریتن","html-entity-encoder.desc":"متن کو HTML Entities میں تبدیل کریں یا Entities دکھائیں۔","html-entity-encoder.out":"تحریر شدہ متن","nav.html-entity-encoder":"HTML Entity ان کوریتن","xml-formatter.title":"XML فارمیٹر","xml-formatter.desc":"XML کو خواندن کے لیے منظم کریں۔","xml-formatter.out":"منظم XML","nav.xml-formatter":"XML فارمیٹر","sql-formatter.title":"SQL فارمیٹر","sql-formatter.desc":"بسازش SQL استعمالات۔","sql-formatter.out":"منظم SQL","nav.sql-formatter":"SQL فارمیٹر","youtube-thumbnail-resizer.title":"تغیر شاچن Thumbnail","youtube-thumbnail-resizer.desc":"Thumbnail کو مخصوص سائز تبدیل کریں۔","youtube-thumbnail-resizer.out":"تبدیل شدہ تصویر","nav.youtube-thumbnail-resizer":"تغیر شاچن Thumbnail","social-media-image-size-checker.title":"بررسی سائز تصویر سوشل میڈیا","social-media-image-size-checker.desc":"عام سوشل میڈیا سائزوں سے تصویر کی سائز چیک کریں۔","social-media-image-size-checker.out":"سائز چیک","nav.social-media-image-size-checker":"بررسی سائز تصویر سوشل میڈیا","instagram-caption-formatter.title":"منسق کیپشن انسٹاگرام","instagram-caption-formatter.desc":"کمیپشن کو ہر لائین میں ایک بڑا حرف سے منظم کریں۔","instagram-caption-formatter.out":"منظم کیپشن","nav.instagram-caption-formatter":"منسق کیپشن انسٹاگرام","hashtag-counter.title":"شمارہ هاید","hashtag-counter.desc":"متن میں شمارہ هاید کریں۔","hashtag-counter.out":"شمارہ هاید تعداد","nav.hashtag-counter":"شمارہ هاید","duplicate-text-finder.title":"تلخیص تکرار","duplicate-text-finder.desc":"تکراری لائنیں اور الفاظ تلاش کریں۔","duplicate-text-finder.out":"تکرار ملنے","nav.duplicate-text-finder":"تلخیص تکرار","line-break-remover.title":"ہٹنے والا لائین بریک","line-break-remover.desc":"ہٹیں تمام لائین بریک من متن۔","line-break-remover.out":"متن بلا لائین بریک","nav.line-break-remover":"ہٹنے والا لائین بریک","reading-time-calculator.title":"وقت پڑھنے کیلکولیٹر","reading-time-calculator.desc":"شمار الفاظ سے وقت القراءة تقریباً۔","reading-time-calculator.out":"وقت القراءة","nav.reading-time-calculator":"وقت پڑھنے کیلکولیٹر","word-frequency-counter.title":"شمار لفظ کے بار","word-frequency-counter.desc":"ہر لفظ کی بار شمار کریں۔","word-frequency-counter.out":"لفظی بار","nav.word-frequency-counter":"شمار لفظ کے بار","time-zone-meeting-planner.title":"منصوبہ ٹائم زون","time-zone-meeting-planner.desc":"دو ٹائم زونز کے درمیان میٹنگ منصوبہ بنائیں۔","time-zone-meeting-planner.out":"أوقات الاجتماع","nav.time-zone-meeting-planner":"منصوبہ ٹائم زون"},"ar":{"cgpa-to-percent.title":"CGPA بالنسبة للنسبة","cgpa-to-percent.desc":"حوّل درجة CGPA إلى نسبة (CGPA × 10).","cgpa-to-percent.out":"النسبة","nav.cgpa-to-percent":"CGPA بالنسبة للنسبة","attendance-calculator.title":"حضور آلة","attendance-calculator.desc":"احسب نسبة الحضور وعدد الحصص المفقودة من إجمالي الحصص والحضور.","attendance-calculator.out":"النتيجة","nav.attendance-calculator":"حضور آلة","marks-percentage.title":"نسبة علامات","marks-percentage.desc":"احسب النسبة من العلامات المحصودة والکل.","marks-percentage.out":"النسبة","nav.marks-percentage":"نسبة علامات","gpa-calculator.title":"حاسبة GPA","gpa-calculator.desc":"حوّل GPA إلى نسبة واعرض الدرجة المماثلة.","gpa-calculator.out":"النسبة","nav.gpa-calculator":"حاسبة GPA","exam-grade-calculator.title":"حاسبة زمرة الامتحان","exam-grade-calculator.desc":"احصل على درجة حرفية من النسبة.","exam-grade-calculator.out":"الدرجة","nav.exam-grade-calculator":"حاسبة زمرة الامتحان","study-hours-calculator.title":"محاسب ساعات الدراسة","study-hours-calculator.desc":"احسب الأيام أو الأسابيع المطلوبة للهدف.","study-hours-calculator.out":"الأيام المطلوبة","nav.study-hours-calculator":"محاسب ساعات الدراسة","final-exam-marks.title":"علامات الامتحان النهائية","final-exam-marks.desc":"أضف المكافآت للعلامات واحصل على النسبة النهائية.","final-exam-marks.out":"العلامات النهائية والنسبة","nav.final-exam-marks":"علامات الامتحان النهائية","class-rank-calculator.title":"رتبة الفصل","class-rank-calculator.desc":"اعرض رتبتك كنسبة من الفصل.","class-rank-calculator.out":"رتبة %","nav.class-rank-calculator":"رتبة الفصل","profit-margin.title":"هامش الربح","profit-margin.desc":"احسب نسبة الربح من التكلفة والإيراد.","profit-margin.out":"نسبة الربح","nav.profit-margin":"هامش الربح","break-even.title":"القابل بالتعادل","break-even.desc":"احسب عدد الوحدات اللازم للوصول إلى التعادل.","break-even.out":"الوحدات اللازمة للتعادل","nav.break-even":"القابل بالتعادل","salary.title":"الراتب","salary.desc":"حوّل الراتب الشهري إلى السنوي واليومي.","salary.out":"السنوي","nav.salary":"الراتب","overtime-pay.title":"أجر العمل الإضافي","overtime-pay.desc":"أضف أجور الإضافات إلى الراتب الأساسي.","overtime-pay.out":"إجمالي الأجر","nav.overtime-pay":"أجر العمل الإضافي","electricity-bill.title":"فاتورة الكهرباء","electricity-bill.desc":"احسب الفاتورة من الوحدات المستهلكة وثمن الوحدة.","electricity-bill.out":"إجمالي الفاتورة","nav.electricity-bill":"فاتورة الكهرباء","compound-interest.title":"فائدة مركّبة","compound-interest.desc":"القيمة المستقبلية للرصيد بتراكيب شهرية.","compound-interest.out":"القيمة المستقبلية","nav.compound-interest":"فائدة مركّبة","loan-payoff.title":"تسوية القرض","loan-payoff.desc":"الأشهر والمدفوعات والتكلفات للسداد الكامل.","loan-payoff.out":"الأشهر والتكلفات","nav.loan-payoff":"تسوية القرض","discount.title":"الخصم","discount.desc":"طبّق خصمًا نسبيًا على السعر.","discount.out":"السعر النهائي","nav.discount":"الخصم","markup.title":"الزيادة","markup.desc":"أضف زيادة نسبية على التكلفة.","markup.out":"السعر الفعلي","nav.markup":"الزيادة","freelance-hourly-rate.title":"سعر ساعة المقاول الحر","freelance-hourly-rate.desc":"السعر بالساعة اللازم للوصول إلى هدف شهري.","freelance-hourly-rate.out":"سعر الساعة","nav.freelance-hourly-rate":"سعر ساعة المقاول الحر","svg-to-png.title":"SVG إلى PNG","svg-to-png.desc":"حوّل ملف SVG إلى صورة PNG في متصفحك.","svg-to-png.out":"تحميل PNG","nav.svg-to-png":"SVG إلى PNG","webp-to-png.title":"WebP إلى PNG","webp-to-png.desc":"حوّل ملف WebP إلى صورة PNG في متصفحك.","webp-to-png.out":"تحميل PNG","nav.webp-to-png":"WebP إلى PNG","image-color-replacement.title":"استبدال لون الصورة","image-color-replacement.desc":"استبدل كل البكسلات القریبة من لون بآخر آخر.","image-color-replacement.out":"الصورة المتبدلة","nav.image-color-replacement":"استبدال لون الصورة","image-dpi-changer.title":"تغيير DPI الصورة","image-dpi-changer.desc":"غيّر DPI الصورة بتغيير حجم البكسلات.","image-dpi-changer.out":"حجم الصورة الجديد","nav.image-dpi-changer":"تغيير DPI الصورة","heic-to-jpg.title":"HEIC إلى JPG","heic-to-jpg.desc":"حوّل ملف HEIC إلى JPG باستخدام مكتبة heic2any.","heic-to-jpg.out":"تحميل JPG","nav.heic-to-jpg":"HEIC إلى JPG","pdf-to-grayscale.title":"PDF إلى الرمادي","pdf-to-grayscale.desc":"حوّل كل صفحة من ملف PDF إلى صورة رمزية.","pdf-to-grayscale.out":"الصور الرمزية","nav.pdf-to-grayscale":"PDF إلى الرمادي","image-to-excel.title":"الصورة إلى اكسل","image-to-excel.desc":"اقرأ الصورة وصدّر حجمها CSV.","image-to-excel.out":"تحميل CSV","nav.image-to-excel":"الصورة إلى اكسل","image-metadata-editor.title":"محرر وسوم الصورة","image-metadata-editor.desc":"حرّر عنوانًا ووصفًا للصورة المرفوعة.","image-metadata-editor.out":"الصورة المعدّلة","nav.image-metadata-editor":"محرر وسوم الصورة","cron-generator.title":"مولّد جدول Cron","cron-generator.desc":"ابن عبارة cron من دقيقة و ساعة وحقول أخرى.","cron-generator.out":"عبارة cron","nav.cron-generator":"مولّد جدول Cron","unix-timestamp.title":"مؤشر Unix","unix-timestamp.desc":"حوّل بين مؤشر Unix والتاريخ.","unix-timestamp.out":"النتيجة","nav.unix-timestamp":"مؤشر Unix","dns-lookup.title":"بحث DNS","dns-lookup.desc":"ابحث عن اسم النطاق واعرض عناوين IP.","dns-lookup.out":"عناوين IP","nav.dns-lookup":"بحث DNS","ip-lookup.title":"بحث IP","ip-lookup.desc":"اعثر عنوان IP لخادم أو عن عنوانك.","ip-lookup.out":"عنوان IP","nav.ip-lookup":"بحث IP","user-agent-parser.title":"محلل User Agent","user-agent-parser.desc":"استخرج المتصفح ونظام التشغيل والجهاز من سلسلة User Agent.","user-agent-parser.out":"المعلومات المحدثة","nav.user-agent-parser":"محلل User Agent","robots-txt-generator.title":"مولّد Robots.txt","robots-txt-generator.desc":"أنشئ ملف robots.txt بنوده بقواعدك.","robots-txt-generator.out":"robots.txt","nav.robots-txt-generator":"مولّد Robots.txt","htaccess-generator.title":"مولّد .htaccess","htaccess-generator.desc":"أنشئ قواعد وصول شائعة لApache.","htaccess-generator.out":".htaccess","nav.htaccess-generator":"مولّد .htaccess","html-entity-encoder.title":"ترميز HTML Entities","html-entity-encoder.desc":"ترميز النص كيانات HTML أو استعلامها.","html-entity-encoder.out":"النص المترميز","nav.html-entity-encoder":"ترميز HTML Entities","xml-formatter.title":"مُنسّق XML","xml-formatter.desc":"نسّق XML للقراءة.","xml-formatter.out":"XML منسّق","nav.xml-formatter":"مُنسّق XML","sql-formatter.title":"مُنسّق SQL","sql-formatter.desc":"نسّق استعلامات SQL.","sql-formatter.out":"SQL منسّق","nav.sql-formatter":"مُنسّق SQL","youtube-thumbnail-resizer.title":"مُحَدّث مصغّر YouTube","youtube-thumbnail-resizer.desc":"غيّر مصغّر إلى حجم مخصص.","youtube-thumbnail-resizer.out":"الصورة المُغيّرة","nav.youtube-thumbnail-resizer":"مُحَدّث مصغّر YouTube","social-media-image-size-checker.title":"فحص حجم صورة السوشال ميديا","social-media-image-size-checker.desc":"افحص حجم الصورة مقابلة لأحجام السوشال ميديا الشائعة.","social-media-image-size-checker.out":"فحص الحجم","nav.social-media-image-size-checker":"فحص حجم صورة السوشال ميديا","instagram-caption-formatter.title":"مُنسّق كياب التغريب","instagram-caption-formatter.desc":"نسّق الكیبة بحيث تبدأ كل سطر بحرف كبير.","instagram-caption-formatter.out":"الكيابة المنظمة","nav.instagram-caption-formatter":"مُنسّق كياب التغريب","hashtag-counter.title":"عدّاد هاشتاج","hashtag-counter.desc":"عدّد هاشتاج النص.","hashtag-counter.out":"عدد الهاشتاج","nav.hashtag-counter":"عدّاد هاشتاج","duplicate-text-finder.title":"محدّد تكرار النص","duplicate-text-finder.desc":"اعثر أسطر مكررة و كلمات مكررة.","duplicate-text-finder.out":"مكررات موجودة","nav.duplicate-text-finder":"محدّد تكرار النص","line-break-remover.title":"هتلة أسطر النص","line-break-remover.desc":"هتلة جميع أسطر النص.","line-break-remover.out":"النص بلا أسطر","nav.line-break-remover":"هتلة أسطر النص","reading-time-calculator.title":"محاسب وقت القراءة","reading-time-calculator.desc":"تقدر وقت القراءة من عدد الكلمات.","reading-time-calculator.out":"وقت القراءة","nav.reading-time-calculator":"محاسب وقت القراءة","word-frequency-counter.title":"عدّ فهرس الكلمات","word-frequency-counter.desc":"عدّ مدى تكرار كل كلمة.","word-frequency-counter.out":"تكرارات الكلمات","nav.word-frequency-counter":"عدّ فهرس الكلمات","time-zone-meeting-planner.title":"مخطط وقت الزمنان","time-zone-meeting-planner.desc":"خطط اجتماعًا عبر زمنانين.","time-zone-meeting-planner.out":"أوقات الاجتماع","nav.time-zone-meeting-planner":"مخطط وقت الزمنان"}};
Object.keys(NEW45_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], NEW45_I18N[l]); });
/* ================= 45 new tools: logic + wiring ================= */
function reg(id, fn, optList){
  const o = proTool(id);
  const calc = () => {
    const v = {};
    optList.forEach((n) => { v[n] = o.val(n); });
    const el = o.root.querySelector('[data-' + id + '-out]');
    if (el) el.textContent = (fn ? fn(v) : '') || '—';
  };
  optList.forEach((n) => {
    const el = o.opt(n);
    if (el) {
      el.addEventListener('input', calc);
      if (el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') el.addEventListener('change', calc);
    }
  });
  calc();
}
function regFile(id, optList, handler){
  const o = proTool(id);
  optList.forEach((n) => { const el = o.opt(n); if (el) el.addEventListener('change', () => handler(o, n)); });
}
function readFile(o, opt){
  const el = o.opt(opt); if (!el || !el.files || !el.files[0]) return null;
  return el.files[0];
}
function hexRgb(c){
  const m = /#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c || '');
  if (!m) return null;
  return [1, 3, 5].map(i => parseInt(m[i], 16));
}
function loadImage(f){
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); };
    img.src = url;
  });
}

/* ---------------- pure logic functions ---------------- */
function L_cgpa(v){ const c = +v.cgpa; if (isNaN(c) || c < 0 || c > 4) return '—'; return (c * 10).toFixed(2) + '%'; }
function L_attendance(v){ const t = +v.attTotal || 0, d = +v.attDone || 0; if (t <= 0 || d < 0 || d > t) return '—'; return ((d / t) * 100).toFixed(1) + '% · ' + (t - d) + ' missing'; }
function L_marks(v){ const g = +v.mGet || 0, t = +v.mTot || 0; if (t <= 0 || g < 0 || g > t) return '—'; return ((g / t) * 100).toFixed(1) + '%'; }
function L_gpa(v){ const g = +v.gpa; if (isNaN(g) || g < 0 || g > 4) return '—'; const p = g * 25; return p.toFixed(1) + '% · ' + (p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F'); }
function L_grade(v){ const p = +v.eg; if (isNaN(p) || p < 0 || p > 100) return '—'; return p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F'; }
function L_study(v){ const target = +v.shTarget || 0, per = +v.shPerDay || 0; if (target <= 0 || per <= 0) return '—'; return Math.ceil(target / per) + ' day(s)'; }
function L_finalexam(v){ const m = +v.fmMax || 0, g = +v.fmGet || 0, b = +v.fmBonus || 0; if (m <= 0 || g < 0 || g > m || b < 0) return '—'; const f = g + b; return f + '/' + m + ' = ' + ((f / m) * 100).toFixed(1) + '%'; }
function L_rank(v){ const r = +v.crRank || 0, t = +v.crTotal || 0; if (t <= 0 || r < 1 || r > t) return '—'; return ((r / t) * 100).toFixed(1) + '%'; }
function L_profitmargin(v){ const c = +v.pmCost || 0, r = +v.pmRev || 0; if (r <= 0 || c < 0 || c > r) return '—'; return ((r - c) / r * 100).toFixed(1) + '%'; }
function L_breakeven(v){ const f = +v.beFixed || 0, varCost = +v.beVar || 0, p = +v.bePrice || 0; if (p <= varCost || f < 0) return '0 unit(s)'; return Math.ceil(f / (p - varCost)) + ' unit(s)'; }
function L_salary(v){ const m = +v.salMonthly || 0; if (m <= 0) return '—'; return (m * 12).toLocaleString(); }
function L_overtime(v){ const b = +v.otBase || 0, h = +v.otHours || 0, r = +v.otRate || 0; if (b < 0 || h < 0 || r < 0) return '—'; return (b + h * r).toLocaleString(); }
function L_electricity(v){ const u = +v.ebUnits || 0, r = +v.ebRate || 0; if (u < 0 || r < 0) return '—'; return (u * r).toLocaleString(undefined, { maximumFractionDigits: 2 }); }
function L_compound(v){ const p = +v.ciP || 0, r = +v.ciR || 0, y = +v.ciY || 0; if (p <= 0 || r < 0 || y <= 0) return '—'; const A = p * Math.pow(1 + r / 100 / 12, y * 12); return A.toLocaleString(undefined, { maximumFractionDigits: 2 }); }
function L_loan(v){
  const loan = +v.lpLoan || 0, pay = +v.lpPay || 0, r = +v.lpRate || 0;
  if (loan <= 0 || pay <= 0) return '—';
  const inc = r / 100 / 12;
  let bal = loan, m = 0;
  while (bal > 0.005 && m < 1200){ bal = bal * (1 + inc) - pay; m++; if (m > 1200) break; }
  if (bal > 0.005) return '— (more than 1200 months)';
  let b2 = loan, paid = 0;
  for (let i = 0; i < m; i++){ b2 = b2 * (1 + inc) - pay; paid += pay; }
  return m + ' month(s), total paid ' + paid.toLocaleString(undefined, { maximumFractionDigits: 2 }) + ', interest ' + (paid - loan).toLocaleString(undefined, { maximumFractionDigits: 2 });
}
function L_discount(v){ const p = +v.dcPrice || 0, d = +v.dcDisc || 0; if (p <= 0 || d < 0 || d > 100) return '—'; return (p * (1 - d / 100)).toLocaleString(); }
function L_markup(v){ const c = +v.mkCost || 0, m = +v.mkMark || 0; if (c <= 0 || m < 0) return '—'; return (c * (1 + m / 100)).toLocaleString(); }
function L_freerate(v){ const i = +v.frIncome || 0, h = +v.frHours || 0; if (i <= 0 || h <= 0) return '—'; return (i / h).toLocaleString(undefined, { maximumFractionDigits: 2 }); }
function L_cron(v){ return [v.cronMin, v.cronHour, v.cronDom, v.cronMon, v.cronDow].join(' '); }
function L_unixts(v){
  if (v.utMode === 'ts'){ const t = +v.utVal; if (isNaN(t) || !isFinite(t)) return '—'; return new Date(t * 1000).toLocaleString(); }
  const d = new Date(v.utVal);
  if (isNaN(+d)) return '—';
  return Math.floor(d.getTime() / 1000);
}
function L_uaparser(v){
  const ua = v.uaInput || '';
  const em = /Edg\/([\d.]+)/.exec(ua);
  const b = em || /Chrome\/([\d.]+)|Firefox\/([\d.]+)|Safari\//.exec(ua);
  const os = /Windows/.test(ua) ? 'Windows' : /iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown';
  const br = b ? (em ? 'Edge ' + em[1] : b[1] ? 'Chrome ' + b[1] : b[2] ? 'Firefox ' + b[2] : 'Safari') : 'Unknown';
  return 'Browser: ' + br + ' · OS: ' + os + ' · Device: ' + (/Mobile|Android|iPhone|iPad/.test(ua) ? 'Mobile' : 'Desktop');
}
function L_robotstxt(v){ return v.rtRules || ''; }
function L_htaccess(v){ return v.htRules || ''; }
function L_htmlentity(v){ const s = v.entText || ''; return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function indentXml(xml){
  const src=String(xml||'').replace(/>\s+</g,'><').trim();
  if(!src) return '';
  const toks=src.split(/(<[^>]+>)/g).filter(Boolean);
  let depth=0; const out=[];
  for(let i=0;i<toks.length;i++){
    const part=toks[i];
    if(part[0]!=='<'){
      const t=part.trim();
      if(t){ if(out.length) out[out.length-1]+=t; else out.push(t); }
      continue;
    }
    if(part.startsWith('</')){ depth=Math.max(0,depth-1); out.push('  '.repeat(depth)+part); continue; }
    const selfClose=/\/>$/.test(part)||part.startsWith('<?')||part.startsWith('<!');
    // text-only element: <a>text</a> stays on one line
    if(!selfClose && i+2<toks.length && toks[i+1][0]!== '<' && toks[i+2].startsWith('</')){
      out.push('  '.repeat(depth)+part+toks[i+1].trim()+toks[i+2]);
      i+=2; continue;
    }
    out.push('  '.repeat(depth)+part);
    if(!selfClose) depth++;
  }
  return out.join('\n');
}
function L_xmlfmt(v){
  try {
    const d = new DOMParser().parseFromString(v.xmlInput || '', 'text/xml');
    if (d.getElementsByTagName('parsererror').length) return '—';
    return indentXml(new XMLSerializer().serializeToString(d));
  } catch (e) { return '—'; }
}
function L_sqlfmt(v){
  const lines = (v.sqlInput || '').split(';');
  return lines.map(function (l) { return l.replace(/\s+/g, ' ').trim(); }).filter(Boolean).map(function (l) { return l + ';'; }).join('\n');
}

/* ---------------- wiring for pure tools ---------------- */
try { reg('cgpa-to-percent', L_cgpa, ['cgpa']); } catch (e) { console.error('reg cgpa-to-percent failed:', e && e.message); }
try { reg('attendance-calculator', L_attendance, ['attTotal', 'attDone']); } catch (e) { console.error('reg attendance-calculator failed:', e && e.message); }
try { reg('marks-percentage', L_marks, ['mGet', 'mTot']); } catch (e) { console.error('reg marks-percentage failed:', e && e.message); }
try { reg('gpa-calculator', L_gpa, ['gpa']); } catch (e) { console.error('reg gpa-calculator failed:', e && e.message); }
try { reg('exam-grade-calculator', L_grade, ['eg']); } catch (e) { console.error('reg exam-grade-calculator failed:', e && e.message); }
try { reg('study-hours-calculator', L_study, ['shTarget', 'shPerDay']); } catch (e) { console.error('reg study-hours-calculator failed:', e && e.message); }
try { reg('final-exam-marks', L_finalexam, ['fmMax', 'fmGet', 'fmBonus']); } catch (e) { console.error('reg final-exam-marks failed:', e && e.message); }
try { reg('class-rank-calculator', L_rank, ['crRank', 'crTotal']); } catch (e) { console.error('reg class-rank-calculator failed:', e && e.message); }
try { reg('profit-margin', L_profitmargin, ['pmCost', 'pmRev']); } catch (e) { console.error('reg profit-margin failed:', e && e.message); }
try { reg('break-even', L_breakeven, ['beFixed', 'beVar', 'bePrice']); } catch (e) { console.error('reg break-even failed:', e && e.message); }
try { reg('salary', L_salary, ['salMonthly']); } catch (e) { console.error('reg salary failed:', e && e.message); }
try { reg('overtime-pay', L_overtime, ['otBase', 'otHours', 'otRate']); } catch (e) { console.error('reg overtime-pay failed:', e && e.message); }
try { reg('electricity-bill', L_electricity, ['ebUnits', 'ebRate']); } catch (e) { console.error('reg electricity-bill failed:', e && e.message); }
try { reg('compound-interest', L_compound, ['ciP', 'ciR', 'ciY']); } catch (e) { console.error('reg compound-interest failed:', e && e.message); }
try { reg('loan-payoff', L_loan, ['lpLoan', 'lpPay', 'lpRate']); } catch (e) { console.error('reg loan-payoff failed:', e && e.message); }
try { reg('discount', L_discount, ['dcPrice', 'dcDisc']); } catch (e) { console.error('reg discount failed:', e && e.message); }
try { reg('markup', L_markup, ['mkCost', 'mkMark']); } catch (e) { console.error('reg markup failed:', e && e.message); }
try { reg('freelance-hourly-rate', L_freerate, ['frIncome', 'frHours']); } catch (e) { console.error('reg freelance-hourly-rate failed:', e && e.message); }
try { reg('cron-generator', L_cron, ['cronMin', 'cronHour', 'cronDom', 'cronMon', 'cronDow']); } catch (e) { console.error('reg cron-generator failed:', e && e.message); }
try { reg('unix-timestamp', L_unixts, ['utVal', 'utMode']); } catch (e) { console.error('reg unix-timestamp failed:', e && e.message); }
try { reg('user-agent-parser', L_uaparser, ['uaInput']); } catch (e) { console.error('reg user-agent-parser failed:', e && e.message); }
try { reg('robots-txt-generator', L_robotstxt, ['rtRules']); } catch (e) { console.error('reg robots-txt-generator failed:', e && e.message); }
try { reg('htaccess-generator', L_htaccess, ['htRules']); } catch (e) { console.error('reg htaccess-generator failed:', e && e.message); }
try { reg('html-entity-encoder', L_htmlentity, ['entText']); } catch (e) { console.error('reg html-entity-encoder failed:', e && e.message); }
try { reg('xml-formatter', L_xmlfmt, ['xmlInput']); } catch (e) { console.error('reg xml-formatter failed:', e && e.message); }
try { reg('sql-formatter', L_sqlfmt, ['sqlInput']); } catch (e) { console.error('reg sql-formatter failed:', e && e.message); }

/* ---------------- text tools wiring ---------------- */
function bindText(id, opt, fn){
  const o = proTool(id);
  const el = o.opt(opt);
  if (el) el.addEventListener('input', fn);
}
function setupSmCheck(o){
  const calc = function () {
    const w = +o.val('smsW'), h = +o.val('smsH');
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) return '—';
    const sizes = [['Instagram square', 1080, 1080], ['YouTube thumb', 1280, 720], ['Facebook cover', 820, 312], ['LinkedIn post', 1128, 191], ['Twitter header', 1500, 500]];
    const match = sizes.filter(function (s) { return s[1] === w && s[2] === h; });
    return (match.length ? 'Matches ' : 'Does not match ') + match.map(function (s) { return s[0]; }).join(', ');
  };
  const out = o.root.querySelector('[data-social-media-image-size-checker-out]');
  const run = function () { if (out) out.textContent = calc(); };
  ['smsW', 'smsH'].forEach(function (n) { const el = o.opt(n); if (el) { el.addEventListener('input', run); el.addEventListener('change', run); } });
  run();
}
function setupIgCaption(o){
  o.opt('igCaption').addEventListener('input', function () {
    const el = o.root.querySelector('[data-instagram-caption-formatter-out]');
    el.textContent = (o.val('igCaption') || '').split('\n').map(function (l) {
      const s = l.trim();
      if (!s) return '';
      return s.charAt(0).toUpperCase() + s.slice(1);
    }).join('\n');
  });
}
function setupHashtag(o){
  o.opt('hcText').addEventListener('input', function () {
    const el = o.root.querySelector('[data-hashtag-counter-out]');
    el.textContent = ((o.val('hcText') || '').match(/(^|\s)#([\w-]+)/g) || []).length + ' hashtag(s)';
  });
}
function setupDupFinder(o){
  o.opt('dtText').addEventListener('input', function () {
    const el = o.root.querySelector('[data-duplicate-text-finder-out]');
    const lines = (o.val('dtText') || '').split('\n');
    const c = {};
    lines.forEach(function (l) { c[l] = (c[l] || 0) + 1; });
    const d = Object.keys(c).filter(function (k) { return k.trim() && c[k] > 1; });
    el.textContent = d.length ? d.join(', ') : 'None';
  });
}
function setupLbr(o){
  o.opt('lbrText').addEventListener('input', function () {
    const el = o.root.querySelector('[data-line-break-remover-out]');
    el.textContent = (o.val('lbrText') || '').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  });
}
function setupReadingTime(o){
  o.opt('rtcText').addEventListener('input', function () {
    const el = o.root.querySelector('[data-reading-time-calculator-out]');
    const w = ((o.val('rtcText') || '').match(/\S+/g) || []).length;
    const m = w / 200;
    el.textContent = w + ' word(s), about ' + m.toFixed(1) + ' min';
  });
}
function setupWordFreq(o){
  o.opt('wfcText').addEventListener('input', function () {
    const el = o.root.querySelector('[data-word-frequency-counter-out]');
    const c = {};
    ((o.val('wfcText') || '').match(/\w+/g) || []).forEach(function (w) { c[w] = (c[w] || 0) + 1; });
    const arr = Object.keys(c).map(function (w) { return [w, c[w]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 10);
    el.textContent = arr.map(function (p) { return p[0] + ': ' + p[1]; }).join(', ') || '—';
  });
}
function setupTzMeeting(o){
  o.opt('tzStart').addEventListener('input', function () {
    const el = o.root.querySelector('[data-time-zone-meeting-planner-out]');
    const s = o.val('tzStart');
    if (!s) return;
    const dur = (+o.val('tzDur') || 30) * 60000;
    const d = new Date(s).getTime();
    const tzA = o.val('tzA'), tzB = o.val('tzB');
    const fmt = function (tz, t) { return new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date(t)); };
    const t1 = d + dur;
    el.textContent = fmt(tzA, t1) + ' (in ' + tzA + ') · ' + fmt(tzB, t1) + ' (in ' + tzB + ')';
  });
}
var o = proTool('social-media-image-size-checker');
if (o) setupSmCheck(o);
var o = proTool('instagram-caption-formatter');
if (o) setupIgCaption(o);
var o = proTool('hashtag-counter');
if (o) setupHashtag(o);
var o = proTool('duplicate-text-finder');
if (o) setupDupFinder(o);
var o = proTool('line-break-remover');
if (o) setupLbr(o);
var o = proTool('reading-time-calculator');
if (o) setupReadingTime(o);
var o = proTool('word-frequency-counter');
if (o) setupWordFreq(o);
var o = proTool('time-zone-meeting-planner');
if (o) setupTzMeeting(o);

/* ---------------- file / async tools ---------------- */
function setupSvgToPng(o){
  o.opt('svgFile').addEventListener('change', function () {
    const f = readFile(o, 'svgFile'); if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = function () {
      const c = document.createElement('canvas'); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, c.width, c.height);
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'image.png'; a.click();
      const el = o.root.querySelector('[data-svg-to-png-out]'); if (el) el.textContent = 'PNG ready';
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}
function setupWebpToPng(o){
  o.opt('webpFile').addEventListener('change', function () {
    const f = readFile(o, 'webpFile'); if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = function () {
      const c = document.createElement('canvas'); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, c.width, c.height);
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'image.png'; a.click();
      const el = o.root.querySelector('[data-webp-to-png-out]'); if (el) el.textContent = 'PNG ready';
      URL.revokeObjectURL(url);
    };
    img.onerror = function () {
      const el = o.root.querySelector('[data-webp-to-png-out]'); if (el) el.textContent = 'Could not read this image';
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}
function setupImgColorReplace(o){
  o.opt('icFile').addEventListener('change', function () {
    const f = readFile(o, 'icFile'); if (!f) return;
    loadImage(f).then(function (img) {
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height);
      const fr = hexRgb(o.val('icFrom')), tr = hexRgb(o.val('icTo'));
      if (!fr || !tr) return;
      let changed = 0;
      for (let i = 0; i < d.data.length; i += 4){
        if (Math.abs(d.data[i] - fr[0]) <= 10 && Math.abs(d.data[i + 1] - fr[1]) <= 10 && Math.abs(d.data[i + 2] - fr[2]) <= 10){
          d.data[i] = tr[0]; d.data[i + 1] = tr[1]; d.data[i + 2] = tr[2]; changed++;
        }
      }
      ctx.putImageData(d, 0, 0);
      const el = o.root.querySelector('[data-image-color-replacement-out]');
      if (el) el.textContent = changed + ' pixel(s) replaced';
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'replaced.png'; a.click();
    }).catch(function (e) { console.error(e); toast(t('error.generic') + ': ' + e.message, 'err'); });
  });
}
function setupImageDpi(o){
  o.opt('idFile').addEventListener('change', function () {
    const f = readFile(o, 'idFile'); if (!f) return;
    loadImage(f).then(function (img) {
      const cur = +o.val('idCur') || 72, nw = +o.val('idNew') || 150;
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * nw / cur)); c.height = Math.max(1, Math.round(img.height * nw / cur));
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, c.width, c.height);
      const el = o.root.querySelector('[data-image-dpi-changer-out]');
      if (el) el.textContent = c.width + 'x' + c.height + ' px @ ' + nw + ' DPI';
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'dpi.png'; a.click();
    }).catch(function (e) { console.error(e); toast(t('error.generic') + ': ' + e.message, 'err'); });
  });
}
function setupHeicToJpg(o){
  const loadLib = function () {
    return new Promise(function (res, rej) {
      if (window.heic2any) return res(window.heic2any);
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/heic2any@1.2.0/dist/heic2any.min.js';
      s.onload = function () { res(window.heic2any); };
      s.onerror = rej;
      document.head.appendChild(s);
    });
  };
  o.opt('heicFile').addEventListener('change', function () {
    const f = readFile(o, 'heicFile'); if (!f) return;
    loadLib().then(function (lib) {
      return lib({ files: [f] }).then(function (out) {
        const blob = Array.isArray(out) ? out[0] : out;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'image.jpg'; a.click();
        URL.revokeObjectURL(url);
        const el = o.root.querySelector('[data-heic-to-jpg-out]'); if (el) el.textContent = 'JPG ready';
      });
    }).catch(function (e) { console.error(e); toast(t('error.generic') + ': ' + e.message, 'err'); });
  });
}
async function loadPdf(file){
  if (typeof pdfjsLib === 'undefined') throw new Error('pdf.js not loaded');
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  const n = pdf.numPages;
  const names = [];
  for (let i = 1; i <= n; i++){
    const pg = await pdf.getPage(i);
    const vp = pg.getViewport({ scale: 1 });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    const ctx = c.getContext('2d');
    await pg.render({ canvasContext: ctx }).promise;
    try {
      const d = ctx.getImageData(0, 0, c.width, c.height);
      for (let px = 0; px < d.data.length; px += 4) { const g = d.data[px] * .299 + d.data[px + 1] * .587 + d.data[px + 2] * .114; d.data[px] = d.data[px + 1] = d.data[px + 2] = g; }
      ctx.putImageData(d, 0, 0);
    } catch (e) { /* tainted canvas: fall back to the color render */ }
    const el = document.createElement('a'); el.href = c.toDataURL('image/png'); el.download = 'page-' + i + '.png'; el.click();
    names.push('page-' + i + '.png');
  }
  return names;
}
function setupPdfToGray(o){
  o.opt('gFile').addEventListener('change', function () {
    const f = readFile(o, 'gFile'); if (!f) return;
    loadPdf(f).then(function (names) {
      const el = o.root.querySelector('[data-pdf-to-grayscale-out]');
      if (el) el.textContent = names.join(', ');
    }).catch(function (e) { console.error(e); toast(t('error.generic') + ': ' + e.message, 'err'); });
  });
}
function setupImageToExcel(o){
  o.opt('i2eFile').addEventListener('change', function () {
    const f = readFile(o, 'i2eFile'); if (!f) return;
    loadImage(f).then(function (img) {
      const csv = 'filename,width,height\n"' + String(f.name).replace(/"/g, '""') + '",' + img.width + ',' + img.height;
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      const a = document.createElement('a'); a.href = url; a.download = 'image-info.csv'; a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      const el = o.root.querySelector('[data-image-to-excel-out]');
      if (el) el.textContent = 'Image ' + img.width + 'x' + img.height + ' exported as image-info.csv';
    }).catch(function (e) { console.error(e); toast(t('error.generic') + ': ' + e.message, 'err'); });
  });
}
function setupYtThumbnail(o){
  o.opt('ytFile').addEventListener('change', function () {
    const f = readFile(o, 'ytFile'); if (!f) return;
    loadImage(f).then(function (img) {
      const c = document.createElement('canvas'); c.width = +o.val('ytW') || 1280; c.height = +o.val('ytH') || 720;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, c.width, c.height);
      const a = document.createElement('a'); a.href = c.toDataURL('image/jpeg', 0.9); a.download = 'thumbnail.jpg'; a.click();
      const el = o.root.querySelector('[data-youtube-thumbnail-resizer-out]');
      if (el) el.textContent = c.width + 'x' + c.height;
    }).catch(function (e) { console.error(e); toast(t('error.generic') + ': ' + e.message, 'err'); });
  });
}
var o = proTool('svg-to-png');
if (o) { try { setupSvgToPng(o); } catch (e) { console.error('setup svg-to-png failed:', e); } }
var o = proTool('webp-to-png');
if (o) { try { setupWebpToPng(o); } catch (e) { console.error('setup webp-to-png failed:', e); } }
var o = proTool('image-color-replacement');
if (o) { try { setupImgColorReplace(o); } catch (e) { console.error('setup image-color-replacement failed:', e); } }
var o = proTool('image-dpi-changer');
if (o) { try { setupImageDpi(o); } catch (e) { console.error('setup image-dpi-changer failed:', e); } }
var o = proTool('heic-to-jpg');
if (o) { try { setupHeicToJpg(o); } catch (e) { console.error('setup heic-to-jpg failed:', e); } }
var o = proTool('pdf-to-grayscale');
if (o) { try { setupPdfToGray(o); } catch (e) { console.error('setup pdf-to-grayscale failed:', e); } }
var o = proTool('image-to-excel');
if (o) { try { setupImageToExcel(o); } catch (e) { console.error('setup image-to-excel failed:', e); } }
var o = proTool('youtube-thumbnail-resizer');
if (o) { try { setupYtThumbnail(o); } catch (e) { console.error('setup youtube-thumbnail-resizer failed:', e); } }

/* ---------------- DNS / IP lookup (network tools) ---------------- */
function dohQuery(name, type){
  const url = 'https://dns.google/resolve?name=' + encodeURIComponent(name) + '&type=' + (type || 'A');
  return fetch(url, { headers: { accept: 'application/dns-json' } })
    .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then((j) => (j.Answer || []).filter((a) => a.type === 1 || a.type === 28).map((a) => a.data));
}
function setupDnsLookup(o){
  const el = o.opt('dnsHost'), out = o.root.querySelector('[data-dns-lookup-out]');
  if (!el || !out) return;
  el.placeholder = 'example.com';
  let seq = 0;
  const run = () => {
    const host = el.value.trim();
    if (!host) { out.textContent = '—'; return; }
    if (typeof fetch !== 'function') { out.textContent = 'Network lookup is not supported here'; return; }
    const my = ++seq;
    out.textContent = 'Looking up…';
    Promise.all([dohQuery(host, 'A'), dohQuery(host, 'AAAA')]).then(([a, aaaa]) => {
      if (my !== seq) return;
      const all = [...new Set(a.concat(aaaa))];
      out.textContent = all.length ? all.join(', ') : 'No IP address found';
    }).catch(() => { if (my === seq) out.textContent = 'Lookup failed (check the hostname and your connection)'; });
  };
  el.addEventListener('change', run);
  el.addEventListener('input', () => { clearTimeout(el._t); el._t = setTimeout(run, 500); });
}
function setupIpLookup(o){
  const el = o.opt('ipInput'), out = o.root.querySelector('[data-ip-lookup-out]');
  if (!el || !out) return;
  el.placeholder = 'example.com (leave empty for your IP)';
  let seq = 0;
  const run = () => {
    const host = el.value.trim();
    if (typeof fetch !== 'function') { out.textContent = 'Network lookup is not supported here'; return; }
    const my = ++seq;
    out.textContent = 'Looking up…';
    const p = host
      ? dohQuery(host, 'A').then((ips) => ips.length ? ips.join(', ') : 'No IP address found')
      : fetch('https://api.ipify.org?format=json').then((r) => r.json()).then((j) => j.ip);
    p.then((txt) => { if (my === seq) out.textContent = txt; })
     .catch(() => { if (my === seq) out.textContent = 'Lookup failed (check your connection)'; });
  };
  el.addEventListener('change', run);
  el.addEventListener('input', () => { clearTimeout(el._t); el._t = setTimeout(run, 500); });
  run();
}
var o = proTool('dns-lookup');
if (o) { try { setupDnsLookup(o); } catch (e) { console.error('dns setup failed:', e); } }
var o = proTool('ip-lookup');
if (o) { try { setupIpLookup(o); } catch (e) { console.error('ip setup failed:', e); } }

/* ===================== NEW TOOLS (10 professional tools) ===================== */
function xmlEsc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function dlAnchor(href, name){ const a=document.createElement('a'); a.href=href; a.download=name; document.body.appendChild(a); a.click(); a.remove(); if(href.startsWith('blob:')) setTimeout(()=>URL.revokeObjectURL(href),4000); }

/* 1. PDF -> DOCX (text extraction via pdf.js + minimal OpenXML via JSZip) */
function setupPdfToWord(o){
  const out=o.root.querySelector('[data-pdf-to-word-out]');
  o.root.querySelector('[data-p2w-run]').addEventListener('click', async () => {
    const f=readFile(o,'ptwFile'); if(!f) return;
    try{
      if(!window.JSZip) throw new Error(t('error.generic'));
      if(!window.pdfjsLib) throw new Error(t('error.pdfLibs'));
      if(out) out.textContent='Reading PDF…';
      const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise;
      const paras=[];
      for(let p=1;p<=pdf.numPages;p++){
        if(out) out.textContent='Reading page '+p+' / '+pdf.numPages+'…';
        const page=await pdf.getPage(p);
        const tc=await page.getTextContent();
        let line='';
        tc.items.forEach((it)=>{ line+=it.str; if(it.hasEOL){ paras.push(line); line=''; } });
        if(line.trim()) paras.push(line);
        if(p<pdf.numPages) paras.push('\f');
      }
      const body=paras.map((t)=> t==='\f'
        ? '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'
        : '<w:p><w:r><w:t xml:space="preserve">'+xmlEsc(t)+'</w:t></w:r></w:p>').join('');
      const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>';
      const types='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
      const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
      const zip=new JSZip(); zip.file('[Content_Types].xml',types); zip.file('_rels/.rels',rels); zip.file('word/document.xml',doc);
      const blob=await zip.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
      dlAnchor(URL.createObjectURL(blob),'converted.docx');
      if(out) out.textContent=pdf.numPages+' page(s) → converted.docx';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); if(out) out.textContent='—'; }
  });
}

/* 2. DOCX -> PDF (text extraction from document.xml + pdf-lib rendering) */
function setupWordToPdf(o){
  const out=o.root.querySelector('[data-word-to-pdf-out]');
  o.root.querySelector('[data-w2p-run]').addEventListener('click', async () => {
    const f=readFile(o,'wtpFile'); if(!f) return;
    try{
      if(!/\.docx$/i.test(f.name)) throw new Error('Only .docx files are supported (legacy .doc is not).');
      if(!window.JSZip || !window.PDFLib) throw new Error(t('error.pdfLibs'));
      if(out) out.textContent='Reading document…';
      const zip=await JSZip.loadAsync(f);
      const xmlFile=zip.file('word/document.xml');
      if(!xmlFile) throw new Error('Not a valid DOCX file.');
      const xml=await xmlFile.async('string');
      const paras=[];
      const doc=new DOMParser().parseFromString(xml,'text/xml');
      doc.querySelectorAll('w\\:p, p').forEach((p)=>{ const txt=[...p.getElementsByTagName('*')].filter((n)=>n.localName==='t').map((n)=>n.textContent).join(''); paras.push(txt); });
      const lines=[];
      paras.forEach((p)=>{ let cur=''; (p||'').split(/\s+/).forEach((w)=>{ if((cur+' '+w).trim().length>88){ lines.push(cur.trim()); cur=w; } else cur+=' '+w; }); if(cur.trim()) lines.push(cur.trim()); lines.push(''); });
      const pdfDoc=await PDFLib.PDFDocument.create();
      const font=await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
      let page=pdfDoc.addPage([595.28,841.89]); let y=790;
      const newPage=()=>{ page=pdfDoc.addPage([595.28,841.89]); y=790; };
      lines.forEach((ln)=>{ if(y<60) newPage(); if(ln) page.drawText(ln,{x:50,y,size:11,font,color:PDFLib.rgb(0.05,0.05,0.1)}); y-=16; });
      const bytes=await pdfDoc.save();
      dlAnchor(URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),'converted.pdf');
      if(out) out.textContent=pdfDoc.getPageCount()+' page(s) → converted.pdf';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+(e.message||e),'err'); if(out) out.textContent='—'; }
  });
}

/* 3. PDF -> JPG/PNG (per-page renders, ZIP when multi-page) */
function setupPdfToJpg(o){
  const out=o.root.querySelector('[data-pdf-to-jpg-out]');
  o.root.querySelector('[data-pj-run]').addEventListener('click', async () => {
    const f=readFile(o,'pjFile'); if(!f) return;
    try{
      if(!window.pdfjsLib) throw new Error(t('error.pdfLibs'));
      const fmt=o.segValue('pjFmt')||'jpg';
      const mime=fmt==='png'?'image/png':'image/jpeg';
      const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise;
      const files=[];
      for(let p=1;p<=pdf.numPages;p++){
        if(out) out.textContent='Rendering page '+p+' / '+pdf.numPages+'…';
        const page=await pdf.getPage(p); const vp=page.getViewport({scale:2});
        const c=document.createElement('canvas'); c.width=Math.floor(vp.width); c.height=Math.floor(vp.height);
        await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
        const blob=await new Promise((res)=>c.toBlob(res,mime,0.92));
        files.push({name:'page-'+p+'.'+fmt, blob});
      }
      if(files.length===1){ dlAnchor(URL.createObjectURL(files[0].blob), files[0].name); }
      else if(window.JSZip){ const zip=new JSZip(); files.forEach((x)=>zip.file(x.name,x.blob)); const zb=await zip.generateAsync({type:'blob'}); dlAnchor(URL.createObjectURL(zb),'pages.zip'); }
      else files.forEach((x)=>dlAnchor(URL.createObjectURL(x.blob),x.name));
      if(out) out.textContent=files.length+' image(s) ready ('+fmt.toUpperCase()+')';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); if(out) out.textContent='—'; }
  });
}

/* 4. MP4/Video -> MP3 (WebAudio decode + lamejs MP3 encode) */
function setupMp4ToMp3(o){
  const out=o.root.querySelector('[data-mp4-to-mp3-out]');
  o.root.querySelector('[data-mp3-run]').addEventListener('click', async () => {
    const f=readFile(o,'mp3File'); if(!f) return;
    try{
      await loadLazy('lamejs');
      if(!window.lamejs || !window.lamejs.Mp3Encoder) throw new Error(t('error.generic')+': MP3 encoder failed to load.');
      if(out) out.textContent='Decoding audio…';
      const AC=window.AudioContext||window.webkitAudioContext; if(!AC) throw new Error('Web Audio is not supported in this browser.');
      const ctx=new AC();
      const buf=await ctx.decodeAudioData(await f.arrayBuffer());
      const ch=Math.min(2,buf.numberOfChannels), sr=buf.sampleRate, br=+o.val('mp3Br')||192;
      const enc=new lamejs.Mp3Encoder(ch,sr,br);
      const left=buf.getChannelData(0), right=ch>1?buf.getChannelData(1):left;
      const parts=[]; const block=1152;
      for(let i=0;i<left.length;i+=block){
        const l=left.subarray(i,i+block), r=right.subarray(i,i+block);
        const encData=ch>1?enc.encodeBuffer(l,r):enc.encodeBuffer(l);
        if(encData.length) parts.push(new Int8Array(encData));
        if(out && i%(block*400)===0) out.textContent='Encoding… '+Math.round(i/left.length*100)+'%';
      }
      const end=enc.flush(); if(end.length) parts.push(new Int8Array(end));
      const blob=new Blob(parts,{type:'audio/mpeg'});
      dlAnchor(URL.createObjectURL(blob), (f.name.replace(/\.[^.]+$/,'')||'audio')+'.mp3');
      if(out) out.textContent='MP3 ready · '+Math.round(buf.duration)+'s · '+(blob.size/1048576).toFixed(2)+' MB';
      toast(t('toast.done'),'ok');
      ctx.close();
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); if(out) out.textContent='—'; }
  });
}

/* 5. Currency converter (Frankfurter live rates, ECB source) */
function setupCurrency(o){
  const amtEl=o.opt('ccAmt'), fromEl=o.opt('ccFrom'), toEl=o.opt('ccTo');
  const meta=o.root.querySelector('[data-cc-meta]'), outEl=o.root.querySelector('[data-currency-converter-out]');
  let cache=null; // {base, rates, date}
  const MAJOR=['USD','EUR','INR','GBP','AED','SAR','PKR','BDT','NPR','LKR','JPY','AUD','CAD','CHF','CNY','SGD','MYR','QAR','KWD','OMR'];
  const fill=(list)=>{
    [fromEl,toEl].forEach((sel)=>{ sel.innerHTML=''; list.forEach((c)=>{ const op=document.createElement('option'); op.value=c; op.textContent=c; sel.appendChild(op); }); });
    fromEl.value='USD'; toEl.value='INR';
  };
  fill(MAJOR);
  const load=async()=>{
    if(meta) meta.textContent='Loading live rates…';
    try{
      const r=await fetch('https://api.frankfurter.app/currencies'); if(!r.ok) throw new Error('rates fetch failed');
      const curr=await r.json(); const codes=Object.keys(curr).sort();
      if(codes.length>20) fill(codes);
    }catch(e){ /* keep MAJOR list */ }
    try{
      const r=await fetch('https://api.frankfurter.app/latest?from='+fromEl.value); if(!r.ok) throw new Error('rates fetch failed');
      const j=await r.json(); cache={base:j.base, rates:j.rates, date:j.date};
      if(meta) meta.textContent='Rates: '+j.base+' base · updated '+j.date+' (Frankfurter / ECB)';
    }catch(e){
      try{
        const r=await fetch('https://open.er-api.com/v6/latest/'+fromEl.value); if(!r.ok) throw new Error('rates fetch failed');
        const j=await r.json(); if(j.result!=='success') throw new Error('rates fetch failed');
        cache={base:j.base_code, rates:j.rates, date:j.time_last_update_utc};
        if(meta) meta.textContent='Rates: '+j.base_code+' base · updated '+j.time_last_update_utc+' (ExchangeRate-API)';
      }catch(e2){ cache=null; if(meta) meta.textContent='Could not load live rates. Check your connection, then press Refresh.'; }
    }
    calc();
  };
  const calc=()=>{
    const amt=+amtEl.value||0;
    if(!cache||!cache.rates){ if(outEl) outEl.textContent='—'; return; }
    // rates are relative to cache.base; convert via base if needed
    const toRate=cache.base===fromEl.value?cache.rates[toEl.value]:(cache.rates[toEl.value]/cache.rates[fromEl.value]);
    if(!toRate||!isFinite(toRate)){ if(outEl) outEl.textContent='—'; return; }
    const res=amt*toRate;
    if(outEl) outEl.textContent=res.toLocaleString(undefined,{maximumFractionDigits:2})+' '+toEl.value;
    if(meta&&cache) meta.textContent='1 '+fromEl.value+' = '+toRate.toLocaleString(undefined,{maximumFractionDigits:6})+' '+toEl.value+' · rates '+cache.date+' ('+cache.base+' base)';
  };
  [amtEl,fromEl,toEl].forEach((el)=>el.addEventListener('input',()=>{ if(cache&&cache.base!==fromEl.value){ load(); } else calc(); }));
  fromEl.addEventListener('change',load);
  o.root.querySelector('[data-cc-swap]').addEventListener('click',()=>{ const t=fromEl.value; fromEl.value=toEl.value; toEl.value=t; load(); });
  o.root.querySelector('[data-cc-refresh]').addEventListener('click',load);
  // Only fetch live rates when this tool's own page is active.
  if (location.pathname.indexOf(o.cfg.id) !== -1) load();
}

/* 6. Scientific calculator — safe recursive-descent evaluator (no eval) */
function sciTokenize(s){
  const toks=[]; let i=0;
  while(i<s.length){
    const c=s[i];
    if(c===' '||c==='\t'){ i++; continue; }
    if(/[0-9.]/.test(c)){ let j=i; while(j<s.length&&/[0-9.]/.test(s[j])) j++; const num=parseFloat(s.slice(i,j)); if(isNaN(num)) throw new Error('Invalid number'); toks.push({t:'num',v:num}); i=j; continue; }
    if(/[a-zA-Zπ]/.test(c)){ let j=i; while(j<s.length&&/[a-zA-Z]/.test(s[j])) j++; const word=s.slice(i,j).toLowerCase(); toks.push({t:'word',v:word}); i=j; continue; }
    if('+-*/^%(),!'.includes(c)){ toks.push({t:'op',v:c}); i++; continue; }
    if(s.startsWith('π',i)){ toks.push({t:'num',v:Math.PI}); i++; continue; }
    throw new Error('Unexpected character: '+c);
  }
  toks.push({t:'end'});
  return toks;
}
function sciEval(expr, deg){
  const toks=sciTokenize(String(expr||'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'.'));
  let pos=0;
  const peek=()=>toks[pos], next=()=>toks[pos++];
  const FUNCS={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,log:Math.log10,ln:Math.log,sqrt:Math.sqrt};
  const conv=(x,isInv)=>{ if(!deg) return x; return isInv? x*180/Math.PI : x*Math.PI/180; };
  function parseExpr(){
    let v=parseTerm();
    while(peek().t==='op'&&(peek().v==='+'||peek().v==='-')){ const op=next().v; const r=parseTerm(); v=op==='+'?v+r:v-r; }
    return v;
  }
  function parseTerm(){
    let v=parseUnary();
    for(;;){
      const p=peek();
      if(p.t==='op'&&(p.v==='*'||p.v==='/')){ next(); const r=parseUnary(); v=p.v==='*'?v*r:v/r; }
      else if(p.t==='num'||p.t==='word'||(p.t==='op'&&p.v==='(')){ const r=parseUnary(); v=v*r; }
      else break;
    }
    return v;
  }
  function parseUnary(){
    if(peek().t==='op'&&peek().v==='-'){ next(); return -parseUnary(); }
    if(peek().t==='op'&&peek().v==='+'){ next(); return parseUnary(); }
    return parsePower();
  }
  function parsePower(){
    let v=parsePostfix();
    if(peek().t==='op'&&peek().v==='^'){ next(); const e=parseUnary(); v=Math.pow(v,e); }
    return v;
  }
  function parsePostfix(){
    let v=parsePrimary();
    while(peek().t==='op'&&(peek().v==='!'||peek().v==='%')){ const op=next().v; if(op==='!'){ if(v<0||Math.floor(v)!==v||v>170) throw new Error('Factorial needs a non-negative integer'); let f=1; for(let k=2;k<=v;k++) f*=k; v=f; } else v=v/100; }
    return v;
  }
  function parsePrimary(){
    const tk=next();
    if(tk.t==='num') return tk.v;
    if(tk.t==='op'&&tk.v==='('){ const v=parseExpr(); if(!(peek().t==='op'&&peek().v===')')) throw new Error('Missing closing bracket'); next(); return v; }
    if(tk.t==='word'){
      if(tk.v==='pi') return Math.PI;
      if(tk.v==='e') return Math.E;
      const fn=FUNCS[tk.v];
      if(!fn) throw new Error('Unknown function: '+tk.v);
      if(!(peek().t==='op'&&peek().v==='(')) throw new Error('Expected ( after '+tk.v);
      next();
      const arg=parseExpr();
      if(!(peek().t==='op'&&peek().v===')')) throw new Error('Missing closing bracket');
      next();
      const isInv=tk.v.startsWith('a');
      const isTrig=['sin','cos','tan'].includes(tk.v);
      return isInv? conv(fn(arg),true) : isTrig? fn(conv(arg,false)) : fn(arg);
    }
    throw new Error('Unexpected token');
  }
  const result=parseExpr();
  if(peek().t!=='end') throw new Error('Unexpected trailing input');
  if(typeof result!=='number'||isNaN(result)) throw new Error('Invalid result');
  if(!isFinite(result)) throw new Error('Result out of range');
  return result;
}
function setupSciCalc(o){
  const disp=o.opt('sciDisp'), out=o.root.querySelector('[data-scientific-calculator-out]');
  const keys=[['7','8','9','÷','('],['4','5','6','×',')'],['1','2','3','-','%'],['0','.','π','+','^'],['sin','cos','tan','sqrt','LN'],['asin','log','ln','e','!'],['C','⌫','=','±','ANS']];
  let ans=0;
  const box=o.root.querySelector('[data-sci-keys]');
  if(box){
    box.innerHTML='';
    keys.flat().forEach((k)=>{
      const b=document.createElement('button'); b.type='button'; b.className='btn sci-key'+(k==='='?' btn-primary':''); b.textContent=k; b.dataset.sci=k;
      b.addEventListener('click',()=>sciPress(k));
      box.appendChild(b);
    });
  }
  function sciPress(k){
    if(k==='C'){ disp.value=''; if(out) out.textContent='—'; return; }
    if(k==='⌫'){ disp.value=disp.value.slice(0,-1); return; }
    if(k==='ANS'){ disp.value+=String(ans); return; }
    if(k==='±'){ disp.value+=disp.value.startsWith('-')?disp.value.slice(1):'-'+disp.value; return; }
    if(k==='='){ run(); return; }
    const map={'÷':'/','×':'*','LN':'ln(','sqrt':'sqrt('};
    disp.value+= (map[k]||k);
    disp.focus();
  }
  function run(){
    const deg=o.segValue('sciMode')!=='rad';
    try{
      const v=sciEval(disp.value,deg);
      ans=v;
      const txt=Number.isInteger(v)?String(v):String(parseFloat(v.toPrecision(12)));
      if(out) out.textContent=txt;
      disp.value=txt;
    }catch(e){ if(out) out.textContent='Error: '+e.message; }
  }
  disp.addEventListener('keydown',(e)=>{ if(e.key==='Enter'){ e.preventDefault(); run(); } });
  disp.addEventListener('input',()=>{ try{ const v=sciEval(disp.value,o.segValue('sciMode')!=='rad'); if(out) out.textContent=String(parseFloat(v.toPrecision(12))); }catch(e){} });
}

/* 7. QR scanner (camera + image upload, jsQR lazy) */
function setupQrScan(o){
  const vid=o.root.querySelector('[data-qr-video]'), out=o.root.querySelector('[data-qr-scanner-out]'), res=o.root.querySelector('[data-qr-result]');
  let stream=null, raf=0, stopped=false;
  const show=(txt)=>{
    if(out) out.textContent=txt;
    if(res){
      res.textContent='';
      if(/^https?:\/\//i.test(txt)){
        const a=document.createElement('a'); a.href=txt; a.textContent=txt; a.rel='noopener noreferrer'; a.target='_blank'; res.appendChild(a);
      } else {
        res.textContent=txt;
        if(/^(javascript:|data:|vbscript:)/i.test(txt)) res.textContent+= '  (Shown as text only — do not open suspicious links.)';
      }
    }
  };
  const stop=()=>{ stopped=true; cancelAnimationFrame(raf); if(stream){ stream.getTracks().forEach((t)=>t.stop()); stream=null; } if(vid) vid.srcObject=null; };
  async function decodeCanvas(canvas){
    await loadLazy('jsqr');
    if(!window.jsQR) throw new Error('QR decoder failed to load.');
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const img=ctx.getImageData(0,0,canvas.width,canvas.height);
    const r=window.jsQR(img.data,img.width,img.height);
    return r&&r.data?r.data:null;
  }
  o.root.querySelector('[data-qr-start]').addEventListener('click', async ()=>{
    try{
      await loadLazy('jsqr');
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) throw new Error('Camera is not available in this browser.');
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
      vid.srcObject=stream; await vid.play();
      stopped=false;
      const c=document.createElement('canvas');
      const loop=async ()=>{
        if(stopped||!stream) return;
        if(vid.readyState>=2){
          c.width=vid.videoWidth; c.height=vid.videoHeight;
          c.getContext('2d').drawImage(vid,0,0);
          try{ const txt=await decodeCanvas(c); if(txt){ show(txt); stop(); toast(t('toast.done'),'ok'); return; } }catch(e){}
        }
        raf=requestAnimationFrame(loop);
      };
      loop();
      if(out) out.textContent='Scanning… point the camera at a QR code.';
    }catch(e){ console.error(e); toast(t('error.generic')+': '+(e.name==='NotAllowedError'?'Camera permission denied. Allow camera access, or upload an image instead.':e.message),'err'); }
  });
  o.root.querySelector('[data-qr-stop]').addEventListener('click',()=>{ stop(); if(out) out.textContent='—'; });
  o.opt('qrFile').addEventListener('change', async ()=>{
    const f=o.opt('qrFile').files&&o.opt('qrFile').files[0]; if(!f) return;
    try{
      const img=await loadImageFromFile(f);
      const c=document.createElement('canvas'); c.width=img.naturalWidth; c.height=img.naturalHeight;
      c.getContext('2d').drawImage(img,0,0);
      const txt=await decodeCanvas(c);
      show(txt||'No QR code found in this image.');
      if(txt) toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); }
  });
  o.clear=function(){ stop(); if(out) out.textContent='—'; if(res) res.textContent=''; };
}

/* 8. Website speed test (PageSpeed Insights, keyless-tolerant) */
const PSI_API_KEY=''; // optional: paste a free Google PageSpeed API key here for reliable quota (otherwise keyless shared quota applies)
function setupSpeedTest(o){
  const out=o.root.querySelector('[data-speed-test-out]');
  const metrics=o.root.querySelector('[data-st-metrics]');
  const setScore=(sel,v)=>{ const el=o.root.querySelector(sel); if(el) el.textContent=(v===null||v===undefined||isNaN(v))?'—':Math.round(v*100); };
  o.root.querySelector('[data-st-run]').addEventListener('click', async ()=>{
    let url=(o.val('stUrl')||'').trim();
    if(!url){ toast(t('error.generic')+': Enter a website URL first.','err'); return; }
    if(!/^https?:\/\//i.test(url)) url='https://'+url;
    try{ new URL(url); }catch(e){ toast(t('error.generic')+': That URL does not look valid.','err'); return; }
    const strat=o.segValue('stStrategy')||'mobile';
    if(out) out.textContent='Running lab test (this can take 20–60 seconds)…';
    if(metrics) metrics.textContent='Waiting for PageSpeed Insights…';
    try{
      const api='https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url='+encodeURIComponent(url)+'&strategy='+strat+'&category=performance&category=accessibility&category=best-practices&category=seo'+(PSI_API_KEY?'&key='+encodeURIComponent(PSI_API_KEY):'');
      const r=await fetch(api);
      if(r.status===429) throw new Error('Google PageSpeed free (keyless) quota is currently exceeded. Please try again in a few minutes.');
      if(!r.ok) throw new Error('PageSpeed request failed (HTTP '+r.status+').');
      const j=await r.json();
      const cats=j.lighthouseResult&&j.lighthouseResult.categories;
      const audits=j.lighthouseResult&&j.lighthouseResult.audits;
      if(!cats) throw new Error('No result returned for this URL.');
      setScore('[data-st-perf]',cats.performance&&cats.performance.score);
      setScore('[data-st-acc]',cats.accessibility&&cats.accessibility.score);
      setScore('[data-st-bp]',cats['best-practices']&&cats['best-practices'].score);
      setScore('[data-st-seo]',cats.seo&&cats.seo.score);
      const line=(id,label)=>{ const a=audits&&audits[id]; return a? label+': '+(a.displayValue||'—') : null; };
      const parts=[line('largest-contentful-paint','LCP'),line('cumulative-layout-shift','CLS'),line('first-contentful-paint','FCP'),line('total-blocking-time','TBT'),line('interactive','Time to Interactive'),line('speed-index','Speed Index')].filter(Boolean);
      if(metrics) metrics.textContent=parts.length?parts.join(' · '):'No metric details returned.';
      if(out) out.textContent='Done · '+new URL(url).hostname+' ('+strat+')';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); if(out) out.textContent='—'; }
  });
}

/* 9. Income tax (India FY2025-26 new regime + USA federal 2024) */
function indiaTaxCalc(income, extraDed, salaried){
  const std=salaried?75000:0;
  const taxable=Math.max(0,(+income||0)-std-(+extraDed||0));
  const slabs=[[400000,0],[800000,0.05],[1200000,0.10],[1600000,0.15],[2000000,0.20],[2400000,0.25],[Infinity,0.30]];
  let tax=0, prev=0; const rows=[];
  for(const [limit,rate] of slabs){
    if(taxable<=prev) break;
    const amt=Math.min(taxable,limit)-prev;
    tax+=amt*rate;
    rows.push({label:'₹'+prev.toLocaleString('en-IN')+' – '+(limit===Infinity?'above':'₹'+limit.toLocaleString('en-IN')), amt:amt*rate});
    prev=limit;
  }
  let rebate=0;
  if(taxable<=1200000) rebate=Math.min(tax,60000);
  const afterRebate=tax-rebate;
  const cess=afterRebate*0.04;
  return {taxable, tax:tax, rebate, cess, total:afterRebate+cess, rows};
}
function usTaxCalc(income, extraDed, status){
  const std={single:14600,mfj:29200,head:21900}[status]||14600;
  const taxable=Math.max(0,(+income||0)-std-(+extraDed||0));
  const B={single:[[11600,.10],[47150,.12],[100525,.22],[191950,.24],[243725,.32],[609350,.35],[Infinity,.37]],
           mfj:[[23200,.10],[94300,.12],[201050,.22],[383900,.24],[487450,.32],[731200,.35],[Infinity,.37]],
           head:[[16550,.10],[63100,.12],[100500,.22],[191950,.24],[243700,.32],[609350,.35],[Infinity,.37]]}[status];
  let tax=0,prev=0; const rows=[];
  for(const [limit,rate] of B){
    if(taxable<=prev) break;
    const amt=Math.min(taxable,limit)-prev;
    tax+=amt*rate;
    rows.push({label:'$'+prev.toLocaleString('en-US')+' – '+(limit===Infinity?'above':'$'+limit.toLocaleString('en-US')), amt:amt*rate});
    prev=limit;
  }
  return {taxable, tax, total:tax, rows};
}
function setupIncomeTax(o){
  const out=o.root.querySelector('[data-income-tax-out]'), brk=o.root.querySelector('[data-tax-break]');
  const grpIn=o.root.querySelector('[data-tax-india]'), grpUs=o.root.querySelector('[data-tax-us]');
  const fmtIN=(n)=>'₹'+Math.round(n).toLocaleString('en-IN');
  const fmtUS=(n)=>'$'+Math.round(n).toLocaleString('en-US');
  const calc=()=>{
    const country=o.segValue('taxCountry')||'india';
    if(country==='us'){ if(grpIn) grpIn.hidden=true; if(grpUs) grpUs.hidden=false; }
    else { if(grpIn) grpIn.hidden=false; if(grpUs) grpUs.hidden=true; }
    let r, fmt, cur;
    if(country==='us'){
      r=usTaxCalc(o.val('taxInUs'), o.val('taxDedUs'), o.segValue('taxStatus')||'single'); fmt=fmtUS; cur='$';
      if(out) out.textContent=fmt(r.total)+'  (effective '+(r.taxable>0?(r.total/r.taxable*100).toFixed(1):'0')+'% of taxable)';
    } else {
      r=indiaTaxCalc(o.val('taxInIn'), o.val('taxDedIn'), !!o.val('taxSalaried')); fmt=fmtIN; cur='₹';
      if(out) out.textContent=fmt(r.total)+'  (incl. 4% cess'+(r.rebate?' after 87A rebate':'')+')';
    }
    if(brk){
      let html='Taxable income: '+fmt(r.taxable)+'<br>';
      r.rows.forEach((row)=>{ if(row.amt>0) html+=esc(row.label)+': '+esc(fmt(row.amt))+'<br>'; });
      if(country!=='us') html+='87A rebate: −'+esc(fmt(r.rebate))+'<br>Health & education cess (4%): '+esc(fmt(r.cess));
      brk.innerHTML=html;
    }
  };
  o.root.querySelectorAll('input').forEach((el)=>el.addEventListener('input',calc));
  o.root.querySelectorAll('[data-seg="taxStatus"] .seg-btn, [data-seg="taxCountry"] .seg-btn').forEach((b)=>b.addEventListener('click',()=>setTimeout(calc,0)));
  calc();
}

/* 10. Advanced photo editor (canvas adjust/crop/rotate/flip/text/export) */
function setupPhotoEditor(o){
  const canvas=o.root.querySelector('[data-pe-canvas]'), out=o.root.querySelector('[data-photo-editor-out]');
  let img=null, rot=0, flipH=1, flipV=1;
  const FILTERS={none:'',vivid:'saturate(1.4) contrast(1.1)',mono:'grayscale(1)',sepia:'sepia(0.7)',cool:'hue-rotate(15deg) saturate(1.1)',warm:'sepia(0.35) saturate(1.2) hue-rotate(-10deg)'};
  function draw(){
    if(!img||!canvas) return;
    const ratio=o.segValue('peCrop')||'free';
    let sw=img.naturalWidth, sh=img.naturalHeight, sx=0, sy=0;
    if(ratio!=='free'){
      const parts=ratio.split(':').map(Number); const tr=parts[0]/parts[1], sr=sw/sh;
      if(sr>tr){ const nw=Math.floor(sh*tr); sx=Math.floor((sw-nw)/2); sw=nw; } else { const nh=Math.floor(sw/tr); sy=Math.floor((sh-nh)/2); sh=nh; }
    }
    const swapped=(rot%180!==0);
    let dw=sw, dh=sh;
    const targetW=+o.val('peWidth')||0;
    if(targetW>0){ const sc=targetW/(swapped?sh:sw); dw=Math.round((swapped?sh:sw)*sc); dh=Math.round((swapped?sw:sh)*sc); }
    canvas.width=dw; canvas.height=dh;
    const ctx=canvas.getContext('2d');
    const b=+o.val('peBright')||0, c=+o.val('peContrast')||0, s=+o.val('peSaturation')||0, bl=+o.val('peBlur')||0;
    const preset=FILTERS[o.segValue('peFilter')||'none']||'';
    ctx.filter='brightness('+(1+b/100)+') contrast('+(1+c/100)+') saturate('+(1+s/100)+')'+(bl?' blur('+bl+'px)':'')+(preset?' '+preset:'');
    ctx.save();
    ctx.translate(dw/2,dh/2); ctx.rotate(rot*Math.PI/180); ctx.scale(flipH,flipV);
    ctx.drawImage(img,sx,sy,sw,sh, swapped?-dh/2:-dw/2, swapped?-dw/2:-dh/2, swapped?dh:dw, swapped?dw:dh);
    ctx.restore();
    ctx.filter='none';
    const txt=(o.val('peText')||'').trim();
    if(txt){
      const size=+o.val('peTextSize')||48;
      ctx.font='700 '+size+'px Inter, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      const pos=o.segValue('peTextPos')||'bottom';
      const y=pos==='top'?size*1.2:pos==='center'?dh/2:dh-size*1.2;
      ctx.shadowColor='rgba(0,0,0,.7)'; ctx.shadowBlur=size/6;
      ctx.fillStyle='#ffffff'; ctx.fillText(txt,dw/2,y);
      ctx.shadowBlur=0;
    }
    ['bright','contrast','sat','blur'].forEach((k)=>{ const el=o.root.querySelector('[data-pe-val="'+k+'"]'); if(el) el.textContent=o.val('pe'+k.charAt(0).toUpperCase()+k.slice(1))||'0'; });
    if(out) out.textContent=dw+'×'+dh+' px';
  }
  o.opt('peFile').addEventListener('change', async ()=>{
    const f=o.opt('peFile').files&&o.opt('peFile').files[0]; if(!f) return;
    try{ img=await loadImageFromFile(f); draw(); toast(t('toast.done'),'ok'); }
    catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); }
  });
  o.root.querySelectorAll('input[type=range], input[type=text], input[type=number]').forEach((el)=>el.addEventListener('input',draw));
  o.root.querySelectorAll('.seg-btn').forEach((b)=>b.addEventListener('click',()=>setTimeout(draw,0)));
  o.root.querySelector('[data-pe-rot]').addEventListener('click',()=>{ rot=(rot+90)%360; draw(); });
  o.root.querySelector('[data-pe-fliph]').addEventListener('click',()=>{ flipH*=-1; draw(); });
  o.root.querySelector('[data-pe-flipv]').addEventListener('click',()=>{ flipV*=-1; draw(); });
  o.root.querySelector('[data-pe-reset]').addEventListener('click',()=>{ rot=0; flipH=1; flipV=1; ['peBright','peContrast','peSaturation'].forEach((n)=>{ o.opt(n).value=0; }); o.opt('peBlur').value=0; o.opt('peText').value=''; o.opt('peWidth').value=0; draw(); });
  o.root.querySelector('[data-pe-dl]').addEventListener('click',()=>{
    if(!img){ toast(t('error.noFiles'),'err'); return; }
    const fmt=o.segValue('peFmt')||'png';
    canvas.toBlob((blob)=>{ if(blob) dlAnchor(URL.createObjectURL(blob),'edited.'+fmt); }, fmt==='png'?'image/png':'image/jpeg', 0.92);
  });
}
/* registrations for the 10 new tools */
var o = proTool('pdf-to-word');
if (o) { try { setupPdfToWord(o); } catch (e) { console.error('setup pdf-to-word failed:', e); } }
var o = proTool('word-to-pdf');
if (o) { try { setupWordToPdf(o); } catch (e) { console.error('setup word-to-pdf failed:', e); } }
var o = proTool('pdf-to-jpg');
if (o) { try { setupPdfToJpg(o); } catch (e) { console.error('setup pdf-to-jpg failed:', e); } }
var o = proTool('mp4-to-mp3');
if (o) { try { setupMp4ToMp3(o); } catch (e) { console.error('setup mp4-to-mp3 failed:', e); } }
var o = proTool('currency-converter');
if (o) { try { setupCurrency(o); } catch (e) { console.error('setup currency-converter failed:', e); } }
var o = proTool('scientific-calculator');
if (o) { try { setupSciCalc(o); } catch (e) { console.error('setup scientific-calculator failed:', e); } }
var o = proTool('qr-scanner');
if (o) { try { setupQrScan(o); } catch (e) { console.error('setup qr-scanner failed:', e); } }
var o = proTool('speed-test');
if (o) { try { setupSpeedTest(o); } catch (e) { console.error('setup speed-test failed:', e); } }
var o = proTool('income-tax');
if (o) { try { setupIncomeTax(o); } catch (e) { console.error('setup income-tax failed:', e); } }
var o = proTool('photo-editor');
if (o) { try { setupPhotoEditor(o); } catch (e) { console.error('setup photo-editor failed:', e); } }

/* ===================== AI TOOLS (Phase 6) ===================== */
/* Honest implementations: extractive summarizer, rule-based grammar,
   dictionary rewriter, guided template writer, keyword resume analyzer and
   procedural logo generator all run locally. Translation uses the free
   MyMemory API; image generation uses the free Pollinations service.
   No secrets are embedded; failures surface as clear errors, never fakes. */

/* --- AI Text Summarizer (extractive, frequency-scored) --- */
const AI_STOP=new Set('the a an and or but if then else of at by for with about into through after over between out against during without before under around among is are was were be been being have has had do does did will would shall should can could may might must this that these those i you he she it we they me him her us them my your his its our their mine yours hers ours theirs what which who whom whose when where why how all any both each few more most other some such no nor not only own same so than too very just as in on to from up down off again further once here there am'.split(' '));
function aiSummarize(text, n){
  const sents=String(text||'').match(/[^.!?\n]{2,}[.!?]+|[^.!?\n]{2,}$/g)||[];
  const clean=sents.map((s)=>s.trim()).filter(Boolean);
  if(!clean.length) return '';
  const freq={};
  clean.join(' ').toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).forEach((w)=>{ if(w.length>2&&!AI_STOP.has(w)) freq[w]=(freq[w]||0)+1; });
  const scored=clean.map((s,i)=>{
    const ws=s.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter((w)=>w.length>2&&!AI_STOP.has(w));
    let sc=ws.reduce((a,w)=>a+(freq[w]||0),0)/Math.max(1,ws.length);
    if(i<2) sc*=1.35; else if(i<4) sc*=1.15;
    return {i,s,sc};
  });
  const want=Math.max(1,Math.min(n||3, clean.length));
  return scored.slice().sort((a,b)=>b.sc-a.sc).slice(0,want).sort((a,b)=>a.i-b.i).map((x)=>x.s).join(' ');
}
function setupAiSummarizer(o){
  const out=o.opt('aiSumOut'), status=o.root.querySelector('[data-ai-summarizer-out]');
  o.root.querySelector('[data-ais-run]').addEventListener('click',()=>{
    const text=o.val('aiSumIn')||'';
    if(!text.trim()){ toast(t('error.generic')+': Paste text to summarize first.','err'); return; }
    try{
      const n=parseInt(o.segValue('aiSumLen')||'3',10)||3;
      const sum=aiSummarize(text,n);
      if(!sum){ toast(t('error.generic')+': No sentences found in that text.','err'); return; }
      out.value=sum;
      if(status) status.textContent=text.trim().split(/\s+/).length+' words → '+sum.split(/\s+/).length+' words';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); }
  });
  o.root.querySelector('[data-ais-copy]').addEventListener('click',async()=>{ if(out.value) toast(t('toast.done'),(await exCopy(out.value))?'ok':'err'); });
}

/* --- AI Grammar Checker (rule-based, transparent fixes) --- */
function aiGrammarCheck(input){
  let s=String(input||'');
  const issues=[];
  const apply=(label,fn)=>{ const before=s; s=fn(s); if(s!==before) issues.push(label); };
  apply('Duplicate word removed', (x)=>x.replace(/\b(\w+)([ \t]+)\1\b/gi,'$1'));
  apply('Extra spaces collapsed', (x)=>x.replace(/[ \t]{2,}/g,' '));
  apply('Space before punctuation removed', (x)=>x.replace(/ +([,.!?;:])/g,'$1'));
  apply('Missing space after punctuation fixed', (x)=>x.replace(/([.!?])([A-Z])/g,'$1 $2'));
  apply('a/an agreement fixed', (x)=>{
    x=x.replace(/\ban\s+(?=(?:hour|honest|heir|honor)\b)/gi,'REPLACED'); // protect exceptions placeholder-safe below
    x=x.split('REPLACED').join('an ');
    x=x.replace(/\b(a|A)\s+(?=[aeiouAEIOU])/g,(m,p1)=>p1==='A'?'An ':'an ');
    x=x.replace(/\b(an|An)\s+(?=[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ])/g,(m,p1)=>p1==='An'?'A ':'a ');
    x=x.replace(/\b(a|A)\s+(uni|use|user|one|euro)/gi,'$1 ');
    return x;
  });
  apply('Standalone i → I', (x)=>x.replace(/\bi\b/g,'I'));
  apply('Sentence capitalization fixed', (x)=>x.replace(/(^\s*|[.!?]\s+)([a-z])/g,(m,p1,p2)=>p1+p2.toUpperCase()));
  if(s.trim() && /[a-zA-Z0-9]$/.test(s.trim())) issues.push('Consider ending with punctuation');
  return {fixed:s, issues};
}
function setupAiGrammar(o){
  const inp=o.opt('aiGrIn'), out=o.opt('aiGrOut'), issuesEl=o.root.querySelector('[data-ai-issues]'), status=o.root.querySelector('[data-ai-grammar-checker-out]');
  o.root.querySelector('[data-aig-run]').addEventListener('click',()=>{
    const text=inp.value||'';
    if(!text.trim()){ toast(t('error.generic')+': Paste text to check first.','err'); return; }
    const r=aiGrammarCheck(text);
    out.value=r.fixed;
    if(issuesEl) issuesEl.textContent=r.issues.length?('Found '+r.issues.length+': '+r.issues.join(' · ')):'No issues found — looks good.';
    if(status) status.textContent=r.issues.length?r.issues.length+' issue(s) fixed':'All clear';
    toast(t('toast.done'),'ok');
  });
  o.root.querySelector('[data-aig-copy]').addEventListener('click',async()=>{ if(out.value) toast(t('toast.done'),(await exCopy(out.value))?'ok':'err'); });
}

/* --- AI Content Rewriter (dictionary-based paraphrase) --- */
const AI_SYN={formal:{utilize:'employ',use:'utilize',get:'obtain',help:'assist',show:'demonstrate',need:'require',buy:'purchase',start:'commence',end:'conclude',about:'regarding',also:'furthermore',but:'however',so:'therefore',big:'substantial',make:'create',change:'modify',keep:'retain',ask:'inquire',tell:'inform',fast:'rapid',important:'essential'},simple:{utilize:'use',purchase:'buy',require:'need',assist:'help',demonstrate:'show',commence:'start',regarding:'about',furthermore:'also',therefore:'so',approximately:'about',sufficient:'enough',obtain:'get',commence:'begin',essential:'important'},synonym:{big:'large',good:'great',bad:'poor',happy:'glad',fast:'quick',important:'essential',use:'utilize',help:'assist',show:'display',get:'obtain',make:'create',change:'modify',keep:'retain',start:'begin',end:'finish',buy:'purchase',need:'require',tell:'inform',ask:'request',show2:'reveal'}};
const AI_CONTRACT={"don't":'do not',"can't":'cannot',"won't":'will not',"it's":'it is',"i'm":'I am',"you're":'you are',"we're":'we are',"they're":'they are',"isn't":'is not',"aren't":'are not',"didn't":'did not',"doesn't":'does not',"haven't":'have not',"couldn't":'could not',"shouldn't":'should not',"wouldn't":'would not',"i've":'I have',"we've":'we have',"there's":'there is'};
function aiRewriteText(text, mode){
  let s=String(text||'');
  if(mode==='formal'){
    Object.keys(AI_CONTRACT).forEach((k)=>{ const rep=AI_CONTRACT[k]; s=s.replace(new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi'),(m)=> m[0]===m[0].toUpperCase()? rep.charAt(0).toUpperCase()+rep.slice(1) : rep); });
  }
  const map=AI_SYN[mode]||AI_SYN.synonym;
  Object.keys(map).forEach((w)=>{
    const rep=map[w];
    s=s.replace(new RegExp('\\b'+w+'\\b','gi'),(m)=> m[0]===m[0].toUpperCase()? rep.charAt(0).toUpperCase()+rep.slice(1) : rep);
  });
  return s;
}
function setupAiRewriter(o){
  const inp=o.opt('aiRwIn'), out=o.opt('aiRwOut'), status=o.root.querySelector('[data-ai-content-rewriter-out]');
  o.root.querySelector('[data-air-run]').addEventListener('click',()=>{
    const text=inp.value||'';
    if(!text.trim()){ toast(t('error.generic')+': Paste text to rewrite first.','err'); return; }
    const mode=o.segValue('aiRwMode')||'synonym';
    try{ const r=aiRewriteText(text,mode); out.value=r; if(status) status.textContent='Done ('+mode+')'; toast(t('toast.done'),'ok'); }
    catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); }
  });
  o.root.querySelector('[data-air-copy]').addEventListener('click',async()=>{ if(out.value) toast(t('toast.done'),(await exCopy(out.value))?'ok':'err'); });
}

/* --- AI Writing Assistant (guided structured templates, local) --- */
function aiWriteDraft(topic, type, tone){
  const T=String(topic||'').trim()||'[your topic]';
  const greet={formal:'Respected Sir/Madam,',professional:'Hello,',friendly:'Hi there,'}[tone]||'Hello,';
  const close={formal:'Yours faithfully,',professional:'Best regards,',friendly:'Thanks so much,'}[tone]||'Best regards,';
  if(type==='email'){
    return 'Subject: Regarding '+T+'\n\n'+greet+'\n\nI am writing regarding '+T+'. I wanted to bring this to your attention and request your guidance at the earliest convenience.\n\nPlease let me know the next steps at your end. I will be grateful for your response and support.\n\n'+close+'\n[Your Name]\n[Phone] · [Email]';
  }
  if(type==='letter'){
    return '[Your Address]\n\nDate: [DD/MM/YYYY]\n\nTo,\n[Recipient Name / Department]\n[Organization]\n\nSubject: '+T+'\n\n'+greet+'\n\nWith reference to '+T+', I wish to state the following. I request you to kindly consider this matter and take appropriate action.\n\nI shall be thankful for your cooperation.\n\n'+close+'\n[Your Name]';
  }
  return T.charAt(0).toUpperCase()+T.slice(1)+' is an important subject that deserves careful attention. '+greet+' this note explains the key points clearly and practically.\n\nFirst, understand the requirement in full. Second, act step by step without rushing. Finally, review the result and improve where needed. With consistent effort and clarity, good outcomes follow.\n\n'+close+'\n[Your Name]';
}
function setupAiWriter(o){
  const out=o.opt('aiOut'), status=o.root.querySelector('[data-ai-writing-assistant-out]');
  o.root.querySelector('[data-aiw-run]').addEventListener('click',()=>{
    const topic=o.val('aiTopic');
    if(!String(topic||'').trim()){ toast(t('error.generic')+': Enter a topic first.','err'); return; }
    out.value=aiWriteDraft(topic, o.segValue('aiDocType')||'email', o.segValue('aiTone')||'professional');
    if(status) status.textContent='Draft ready — edit bracketed placeholders before sending.';
    toast(t('toast.done'),'ok');
  });
  o.root.querySelector('[data-aiw-copy]').addEventListener('click',async()=>{ if(out.value) toast(t('toast.done'),(await exCopy(out.value))?'ok':'err'); });
}

/* --- AI Translator (MyMemory free API, honest quota errors) --- */
function setupAiTranslator(o){
  const inp=o.opt('aiTrIn'), out=o.opt('aiTrOut'), meta=o.root.querySelector('[data-ai-meta]'), status=o.root.querySelector('[data-ai-translator-out]');
  const trOne=async(text,from,to)=>{
    const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+encodeURIComponent(from+'|'+to);
    const r=await fetch(url); if(!r.ok) throw new Error('Translation service returned HTTP '+r.status+'.');
    const j=await r.json();
    if(j.quotaFinished) throw new Error('Free translation quota for today is used up. Please try again later.');
    const t=j.responseData&&j.responseData.translatedText;
    if(!t||j.responseStatus===403||j.responseStatus===429) throw new Error('Translation service is unavailable right now (quota or network).');
    return t;
  };
  o.root.querySelector('[data-ait-run]').addEventListener('click', async ()=>{
    const text=inp.value||'';
    if(!text.trim()){ toast(t('error.generic')+': Enter text to translate first.','err'); return; }
    const from=o.val('aiTrFrom')||'en', to=o.val('aiTrTo')||'ur';
    if(from===to){ toast(t('error.generic')+': Choose two different languages.','err'); return; }
    if(out) out.value='Translating…';
    try{
      const parts=text.split(/\n+/).filter((l)=>l.trim());
      const done=[];
      for(const part of parts.slice(0,20)) done.push(await trOne(part,from,to));
      out.value=done.join('\n');
      if(meta) meta.textContent='Translated '+from.toUpperCase()+' → '+to.toUpperCase()+' via MyMemory · '+new Date().toLocaleString();
      if(status) status.textContent='Done';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); out.value=''; toast(t('error.generic')+': '+e.message,'err'); if(status) status.textContent='—'; }
  });
  o.root.querySelector('[data-ait-copy]').addEventListener('click',async()=>{ if(out.value) toast(t('toast.done'),(await exCopy(out.value))?'ok':'err'); });
}

/* --- AI Image Generator (Pollinations free service, honest failures) --- */
function setupAiImageGen(o){
  const promptEl=o.opt('aiImgPrompt'), imgEl=o.root.querySelector('[data-ai-img]'), status=o.root.querySelector('[data-ai-image-generator-out]');
  let lastBlob=null;
  o.root.querySelector('[data-aii-run]').addEventListener('click', async ()=>{
    const prompt=(promptEl.value||'').trim();
    if(!prompt){ toast(t('error.generic')+': Describe the image first.','err'); return; }
    const style=o.segValue('aiImgStyle')||'photo';
    const size=o.segValue('aiImgSize')||'1024x1024';
    const [w,h]=size.split('x').map(Number);
    const styleWords={photo:'photorealistic, high detail',art:'digital painting, vivid colors',anime:'anime style illustration', '3d':'3d render, octane style'}[style]||'';
    const full=prompt+(styleWords?', '+styleWords:'');
    const url='https://image.pollinations.ai/prompt/'+encodeURIComponent(full)+'?width='+w+'&height='+h+'&seed='+Math.floor(Math.random()*999999)+'&nologo=true';
    if(status) status.textContent='Generating (AI service may take 10–30 seconds)…';
    try{
      const r=await fetch(url);
      if(!r.ok) throw new Error('Image service returned HTTP '+r.status+'. Try again in a moment.');
      const blob=await r.blob();
      if(!blob || blob.type.indexOf('image/')!==0) throw new Error('The service did not return an image.');
      lastBlob=blob;
      if(imgEl.src && imgEl.src.startsWith('blob:')) URL.revokeObjectURL(imgEl.src);
      imgEl.src=URL.createObjectURL(blob);
      if(status) status.textContent='Image ready';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); if(status) status.textContent='—'; toast(t('error.generic')+': Image generation failed ('+e.message+'). The free service may be busy — try again.','err'); }
  });
  o.root.querySelector('[data-aii-dl]').addEventListener('click',()=>{
    if(!lastBlob){ toast(t('error.generic')+': Generate an image first.','err'); return; }
    dlAnchor(URL.createObjectURL(lastBlob),'ai-image.jpg');
  });
}

/* --- AI Logo Generator (procedural seeded marks, SVG+PNG export) --- */
function aiHashStr(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function aiRng(seed){ let a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function aiLogoModel(name, style, colorKey){
  const PALETTES={violet:['#6d28d9','#4f46e5','#2563eb'],blue:['#2563eb','#0284c7','#06b6d4'],green:['#059669','#10b981','#84cc16'],orange:['#ea580c','#f59e0b','#facc15'],mono:['#111827','#374151','#9ca3af']};
  const pal=PALETTES[colorKey]||PALETTES.violet;
  const rnd=aiRng(aiHashStr(String(name||'Brand')+style+colorKey));
  const shapes={modern:['circle','hexagon','diamond'],classic:['shield','circle','diamond'],playful:['blob','circle','triangle'],minimal:['square','circle']}[style]||['circle'];
  const shape=shapes[Math.floor(rnd()*shapes.length)];
  const initials=String(name||'B').trim().split(/\s+/).slice(0,2).map((w)=>w.charAt(0).toUpperCase()).join('')||'B';
  return {pal, shape, initials, angle:Math.floor(rnd()*360)};
}
function aiLogoSvg(name, tag, model){
  const {pal,shape,initials}=model;
  const gid='lg-'+Math.floor(Math.random()*1e9);
  let mark='';
  if(shape==='circle') mark='<circle cx="100" cy="86" r="52" fill="url(#'+gid+')"/>';
  else if(shape==='hexagon') mark='<polygon points="100,28 150,57 150,115 100,144 50,115 50,57" fill="url(#'+gid+')"/>';
  else if(shape==='diamond') mark='<polygon points="100,26 152,86 100,146 48,86" fill="url(#'+gid+')"/>';
  else if(shape==='shield') mark='<path d="M100 26 L150 44 V96 C150 124 128 142 100 152 C72 142 50 124 50 96 V44 Z" fill="url(#'+gid+')"/>';
  else if(shape==='triangle') mark='<polygon points="100,30 152,140 48,140" fill="url(#'+gid+')"/>';
  else if(shape==='blob') mark='<path d="M100 30c38 0 56 22 52 52-4 32-22 58-50 60C72 144 48 122 50 90c2-34 18-60 50-60z" fill="url(#'+gid+')"/>';
  else mark='<rect x="52" y="38" width="96" height="96" rx="20" fill="url(#'+gid+')"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="400" height="480">'
    +'<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+pal[0]+'"/><stop offset="1" stop-color="'+pal[1]+'"/></linearGradient></defs>'
    +mark
    +'<text x="100" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="700" fill="#ffffff">'+xmlEsc(initials)+'</text>'
    +'<text x="100" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#111827">'+xmlEsc(name||'Your Brand')+'</text>'
    +(tag?'<text x="100" y="212" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#6b7280">'+xmlEsc(tag)+'</text>':'')
    +'</svg>';
}
function setupAiLogo(o){
  const prev=o.root.querySelector('[data-lg-preview]'), status=o.root.querySelector('[data-ai-logo-generator-out]');
  let curSvg='';
  o.root.querySelector('[data-lg-run]').addEventListener('click',()=>{
    const name=(o.val('lgName')||'Your Brand').trim()||'Your Brand';
    const model=aiLogoModel(name, o.segValue('lgStyle')||'modern', o.segValue('lgColor')||'violet');
    curSvg=aiLogoSvg(name,(o.val('lgTag')||'').trim(),model);
    if(prev) prev.innerHTML=curSvg;
    if(status) status.textContent='Logo ready ('+model.shape+')';
    toast(t('toast.done'),'ok');
  });
  o.root.querySelector('[data-lg-svg]').addEventListener('click',()=>{
    if(!curSvg){ toast(t('error.generic')+': Generate a logo first.','err'); return; }
    dlAnchor(URL.createObjectURL(new Blob([curSvg],{type:'image/svg+xml'})),'logo.svg');
  });
  o.root.querySelector('[data-lg-png]').addEventListener('click',()=>{
    if(!curSvg){ toast(t('error.generic')+': Generate a logo first.','err'); return; }
    const url=URL.createObjectURL(new Blob([curSvg],{type:'image/svg+xml'}));
    const img=new Image();
    img.onload=()=>{ const c=document.createElement('canvas'); c.width=800; c.height=960; const ctx=c.getContext('2d'); ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,800,960); ctx.drawImage(img,0,0,800,960); URL.revokeObjectURL(url); c.toBlob((b)=>{ if(b) dlAnchor(URL.createObjectURL(b),'logo.png'); },'image/png'); };
    img.onerror=()=>{ URL.revokeObjectURL(url); toast(t('error.generic')+': PNG export failed.','err'); };
    img.src=url;
  });
}

/* --- AI Resume Assistant (keyword overlap analysis, local) --- */
function aiResumeAnalyze(resume, job){
  const tok=(s)=>{ const m=String(s||'').toLowerCase().match(/[a-z0-9+#.]{2,}/g)||[]; return m.filter((w)=>!AI_STOP.has(w)&&w.length>2); };
  const jdFreq={}; tok(job).forEach((w)=>{ jdFreq[w]=(jdFreq[w]||0)+1; });
  const resSet=new Set(tok(resume));
  const required=Object.keys(jdFreq);
  const matched=required.filter((w)=>resSet.has(w));
  const missing=required.filter((w)=>!resSet.has(w)).sort((a,b)=>(jdFreq[b]-jdFreq[a]));
  const score=required.length?Math.round(matched.length/required.length*100):0;
  return {score, matched, missing, required:required.length};
}
function setupAiResume(o){
  const scoreEl=o.root.querySelector('[data-ra-score]'), matchEl=o.root.querySelector('[data-ra-match]'), missEl=o.root.querySelector('[data-ra-miss]'), tipsEl=o.root.querySelector('[data-ra-tips]'), status=o.root.querySelector('[data-ai-resume-assistant-out]');
  o.root.querySelector('[data-ra-run]').addEventListener('click',()=>{
    const resume=o.val('raText')||'', job=o.val('raJob')||'';
    if(!resume.trim()||!job.trim()){ toast(t('error.generic')+': Paste both your resume and the job description.','err'); return; }
    try{
      const r=aiResumeAnalyze(resume,job);
      if(scoreEl) scoreEl.textContent=r.score+'%';
      if(matchEl) matchEl.textContent=r.matched.length+' of '+r.required;
      if(missEl) missEl.textContent=r.missing.length;
      if(tipsEl){
        let html='Score: <b>'+r.score+'%</b> keyword match. ';
        if(r.missing.length) html+='Missing keywords to add honestly where you have the skill: <b>'+esc(r.missing.slice(0,12).join(', '))+'</b>.<br>';
        html+='Tips: mirror the job\'s own words for skills you truly have; quantify achievements with numbers; keep one page for under 5 years of experience.';
        tipsEl.innerHTML=html;
      }
      if(status) status.textContent='Analysis complete';
      toast(t('toast.done'),'ok');
    }catch(e){ console.error(e); toast(t('error.generic')+': '+e.message,'err'); }
  });
}
/* registrations for AI tools */
var o = proTool('ai-writing-assistant');
if (o) { try { setupAiWriter(o); } catch (e) { console.error('setup ai-writing-assistant failed:', e); } }
var o = proTool('ai-summarizer');
if (o) { try { setupAiSummarizer(o); } catch (e) { console.error('setup ai-summarizer failed:', e); } }
var o = proTool('ai-translator');
if (o) { try { setupAiTranslator(o); } catch (e) { console.error('setup ai-translator failed:', e); } }
var o = proTool('ai-grammar-checker');
if (o) { try { setupAiGrammar(o); } catch (e) { console.error('setup ai-grammar-checker failed:', e); } }
var o = proTool('ai-content-rewriter');
if (o) { try { setupAiRewriter(o); } catch (e) { console.error('setup ai-content-rewriter failed:', e); } }
var o = proTool('ai-image-generator');
if (o) { try { setupAiImageGen(o); } catch (e) { console.error('setup ai-image-generator failed:', e); } }
var o = proTool('ai-logo-generator');
if (o) { try { setupAiLogo(o); } catch (e) { console.error('setup ai-logo-generator failed:', e); } }
var o = proTool('ai-resume-assistant');
if (o) { try { setupAiResume(o); } catch (e) { console.error('setup ai-resume-assistant failed:', e); } }

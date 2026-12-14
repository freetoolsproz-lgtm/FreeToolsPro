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
    img.onerror = rej;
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
function L_xmlfmt(v){
  try {
    const d = new DOMParser().parseFromString(v.xmlInput || '', 'text/xml');
    if (d.getElementsByTagName('parsererror').length) return '—';
    return new XMLSerializer().serializeToString(d);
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
setupSmCheck(proTool('social-media-image-size-checker'));
setupIgCaption(proTool('instagram-caption-formatter'));
setupHashtag(proTool('hashtag-counter'));
setupDupFinder(proTool('duplicate-text-finder'));
setupLbr(proTool('line-break-remover'));
setupReadingTime(proTool('reading-time-calculator'));
setupWordFreq(proTool('word-frequency-counter'));
setupTzMeeting(proTool('time-zone-meeting-planner'));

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
function setupImageMeta(o){
  o.opt('imeFile').addEventListener('change', function () {
    const f = readFile(o, 'imeFile'); if (!f) return;
    loadImage(f).then(function (img) {
      const el = o.root.querySelector('[data-image-metadata-editor-out]');
      if (el) el.textContent = 'Title: ' + (o.val('imeTitle') || '—') + ' · Description: ' + (o.val('imeDesc') || '—');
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
try { setupSvgToPng(proTool('svg-to-png')); } catch (e) { console.error('setup svg-to-png failed:', e); }
try { setupWebpToPng(proTool('webp-to-png')); } catch (e) { console.error('setup webp-to-png failed:', e); }
try { setupImgColorReplace(proTool('image-color-replacement')); } catch (e) { console.error('setup image-color-replacement failed:', e); }
try { setupImageDpi(proTool('image-dpi-changer')); } catch (e) { console.error('setup image-dpi-changer failed:', e); }
try { setupHeicToJpg(proTool('heic-to-jpg')); } catch (e) { console.error('setup heic-to-jpg failed:', e); }
try { setupPdfToGray(proTool('pdf-to-grayscale')); } catch (e) { console.error('setup pdf-to-grayscale failed:', e); }
try { setupImageToExcel(proTool('image-to-excel')); } catch (e) { console.error('setup image-to-excel failed:', e); }
try { setupYtThumbnail(proTool('youtube-thumbnail-resizer')); } catch (e) { console.error('setup youtube-thumbnail-resizer failed:', e); }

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
try { setupDnsLookup(proTool('dns-lookup')); } catch (e) { console.error('dns setup failed:', e); }
try { setupIpLookup(proTool('ip-lookup')); } catch (e) { console.error('ip setup failed:', e); }

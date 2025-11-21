
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface GallerySection {
  id: string;
  title: string;
  description: string;
  images: string[];
}

interface StaffMember {
  srNo: string;
  name: string;
  designation: string;
  subject: string;
}

interface Topper {
  name: string;
  score: string;
}

interface ClassResult {
  total: string;
  passed: string;
  failed: string;
  passPercentage: string;
  toppers: Topper[];
}

interface YearlyResult {
  year: string;
  class10: ClassResult;
  class12: ClassResult;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, NgOptimizedImage]
})
export class AppComponent {
  sections = signal<GallerySection[]>([
    {
      id: 'introduction',
      title: 'परिचय',
      description: 'राजकीय आश्रम पद्धति विद्यालय जौला डिंडौली नागल सहारनपुर का निर्माण, वर्ष 2008 में प्रारम्भ हुआ तथा वर्ष 2011 में विद्यालय संचालित हुआ। विद्यालय की कुल छात्र क्षमता 490 है। यह विद्यालय केवल सामाजिक, आर्थिक दृष्टि से कमजोर व शिक्षा से वंचित, ग्रामीण और शहरी क्षेत्रों के बालकों को शिक्षा के साथ-साथ निशुल्क यूनिफार्म, आवास, दैनिक प्रयोग की सभी वस्तुए, अध्ययन लेखन सामग्री, गणवेश, खेलकूद व कम्प्यूटर की सुविधा उपलब्ध कराता है।',
      images: ['https://picsum.photos/seed/school1/800/600']
    },
    {
      id: 'yoga-prayer',
      title: 'प्रातःकालीन योगा एवं प्रार्थना स्थल',
      description: 'विद्यालय के प्रातः कालीन योगा एवं प्रार्थना स्थल पर प्रतिदिन अलग-अलग प्रार्थना, कविता, कहानी, समाचार एवं पी०टी० कराई जाती है।',
      images: ['https://picsum.photos/seed/yoga1/600/400', 'https://picsum.photos/seed/yoga2/600/400', 'https://picsum.photos/seed/yoga3/600/400']
    },
    {
      id: 'digital-class',
      title: 'डिजिटल शिक्षा (स्मार्ट क्लास)',
      description: 'विद्यालय में छात्रों हेतु स्मार्ट क्लास संचालित की जाती है। डिजिटल शिक्षा के अंतर्गत छात्रों को प्रोजेक्टर, टैब लैब एवं कंप्यूटर लैब में आधुनिक शिक्षा प्रदान की जाती है। गणित विषय को बेहतर बनाने हेतु खान एकेडेमी द्वारा छात्रों को ऑनलाइन शिक्षा की व्यवस्था भी की गयी है।',
      images: ['https://picsum.photos/seed/class1/600/400', 'https://picsum.photos/seed/class2/600/400', 'https://picsum.photos/seed/class3/600/400']
    },
    {
      id: 'classrooms',
      title: 'कक्षाएँ',
      description: 'कक्षाएं हवादार, विद्युत्, पंखे, बत्ती युक्त हैं।',
      images: ['https://picsum.photos/seed/classroom1/600/400', 'https://picsum.photos/seed/classroom2/600/400']
    },
    {
      id: 'library',
      title: 'पुस्तकालय',
      description: 'छात्रों में किताबें पढ़ने की आदत को विकसित करने एवं ज्ञानवर्धन के लिए पुस्तकालय की व्यवस्था है।',
      images: ['https://picsum.photos/seed/library1/600/400']
    },
    {
      id: 'labs',
      title: 'प्रयोगशाला',
      description: 'विद्यालय में जीव विज्ञान, भौतिक विज्ञान, रसायन विज्ञान प्रयोगशाला की व्यवस्था है।',
      images: ['https://picsum.photos/seed/lab1/600/400', 'https://picsum.photos/seed/lab2/600/400']
    },
    {
      id: 'sports',
      title: 'विद्यालय में खेलो का आयोजन',
      description: 'छात्रों के शारीरिक विकास के लिए विभिन्न खेलकूद प्रतियोगिताओं का आयोजन किया जाता है।',
      images: ['https://picsum.photos/seed/sports1/600/400', 'https://picsum.photos/seed/sports2/600/400', 'https://picsum.photos/seed/sports3/600/400']
    },
    {
      id: 'hostel',
      title: 'आवासीय व्यवस्था',
      description: 'विद्यालय का स्वरूप आवासीय होने के कारण विद्यालय में निर्मित छात्रावास पृथक रूप से बालकों के लिए उपलब्ध है। छात्रावास की कुल क्षमता 490 हैं।',
      images: ['https://picsum.photos/seed/hostel1/800/600']
    },
    {
      id: 'mess',
      title: 'मेस व्यवस्था',
      description: 'विद्यालय में निर्धारित मेन्यू के अनुसार सुव्यवस्थित मेस व्यवस्था सुनिश्चित है। सभी छात्र-छात्राएं भोजनालय के डाइनिंग हाल में ही बैठकर भोजन करते हैं। मेस व्यवस्था को सुद्रढ़ एवं सुव्यवस्थित बनाने के लिए मेस कमेटी गठित की गयी है।',
      images: ['https://picsum.photos/seed/mess1/800/600']
    },
    {
      id: 'activities',
      title: 'अन्य गतिविधियां',
      description: 'विद्यालय में वृक्षारोपण, स्वच्छता अभियान, सांस्कृतिक कार्यक्रम, स्वास्थ्य परीक्षण शिविर जैसी अनेक गतिविधियां नियमित रूप से आयोजित की जाती हैं।',
      images: ['https://picsum.photos/seed/activity1/600/400', 'https://picsum.photos/seed/activity2/600/400', 'https://picsum.photos/seed/activity3/600/400', 'https://picsum.photos/seed/activity4/600/400']
    }
  ]);

  staff = signal<StaffMember[]>([
    { srNo: '01', name: 'डॉ० दिनेश कुमार', designation: 'प्र० प्रधानाचार्य', subject: 'इतिहास' },
    { srNo: '02', name: 'श्री पवन कुमार', designation: 'प्रवक्ता', subject: 'जीव विज्ञान' },
    { srNo: '03', name: 'श्री सजीव कुमार सौन्दर्य', designation: 'प्रवक्ता', subject: 'समाजशास्त्र' },
    { srNo: '04', name: 'श्री खालिद अहमद', designation: 'प्रवक्ता', subject: 'अर्थशास्त्र' },
    { srNo: '05', name: 'श्री अनिल कुमार', designation: 'प्रवक्ता', subject: 'रसायन विज्ञान' },
    { srNo: '06', name: 'श्री आशु कुमार', designation: 'सहायक अध्या०', subject: 'विज्ञान' },
    { srNo: '07', name: 'श्री हरदीप सिंह', designation: 'सहायक अध्या०', subject: 'व्यायाम शिक्षक' },
    { srNo: '08', name: 'श्रीमती प्रियंका शर्मा', designation: 'सहायक अध्या०', subject: 'हिंदी' },
    { srNo: '09', name: 'श्रीमती करुणा रानी', designation: 'सहायक अध्या०', subject: 'सामाजिक विज्ञान' },
    { srNo: '10', name: 'श्रीमती प्रियंका', designation: 'सहायक अध्या०', subject: 'अंग्रेजी' },
    { srNo: '11', name: 'श्री रजनीश कुमार', designation: 'सहायक अध्या०', subject: 'सामाजिक विज्ञान' },
    { srNo: '12', name: 'श्रीमती प्रियंका त्यागी', designation: 'सहायक अध्या०', subject: 'अंग्रेजी' }
  ]);
  
  faculties = signal({
    arts: ['हिंदी', 'अंग्रेजी', 'समाजशास्त्र', 'अर्थशास्त्र', 'इतिहास', 'शारीरिक शिक्षा'],
    science: ['हिंदी', 'अंग्रेजी', 'भौतिक विज्ञान', 'रसायन विज्ञान', 'जीव विज्ञान/गणित', 'शारीरिक शिक्षा']
  });

  results = signal<YearlyResult[]>([
    { year: '2022-23', class10: { total: '26', passed: '21', failed: '05', passPercentage: '80.76%', toppers: [{ name: 'विशाल शर्मा', score: '65.60' }, { name: 'पीयूष धीमान', score: '62.00' }, { name: 'नितिन प्रभात', score: '55.80' }] }, class12: { total: '08', passed: '07', failed: '01', passPercentage: '87.50%', toppers: [{ name: 'अजय', score: '75.83' }, { name: 'आकाश', score: '71.50' }, { name: 'सोनू', score: '68.83' }] } },
    { year: '2021-22', class10: { total: '24', passed: '24', failed: '0', passPercentage: '100%', toppers: [{ name: 'आकाश कुमार', score: '75.60' }, { name: 'कन्हैयालाल', score: '63.60' }, { name: 'मयंक कुमार', score: '59.80' }] }, class12: { total: '06', passed: '06', failed: '0', passPercentage: '100%', toppers: [{ name: 'सोनू सैनी', score: '70.16' }, { name: 'ईशांत', score: '66.66' }, { name: 'शिवलाल', score: '62.16' }] } },
    { year: '2020-21', class10: { total: '15', passed: '15', failed: '0', passPercentage: '100%', toppers: [{ name: 'सोनू', score: '75.20' }, { name: 'राहुल सहगल', score: '52.80' }, { name: 'आकाश कुमार', score: '44.60' }] }, class12: { total: '02', passed: '02', failed: '0', passPercentage: '100%', toppers: [{ name: 'विकास कुमार', score: '55.67' }, { name: 'कुणाल', score: '50.00' }] } },
    { year: '2019-20', class10: { total: '18', passed: '11', failed: '07', passPercentage: '61.11%', toppers: [{ name: 'अखिल चौधरी', score: '71.20' }, { name: 'अंकित कुमार', score: '65.40' }, { name: 'सोनू कुमार सैनी', score: '58.20' }] }, class12: { total: '12', passed: '08', failed: '04', passPercentage: '66.66%', toppers: [{ name: 'जुनैद', score: '76.16' }, { name: 'विकास कुमार', score: '61.83' }, { name: 'अंकित सैनी', score: '52.66' }] } },
  ]);
  
  isMobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(value => !value);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }
}

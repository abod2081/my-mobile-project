# مشغل الموسيقى - تطبيق React Native مع Expo Dev Client

تطبيق مشغل موسيقى احترافي مبني باستخدام React Native و Expo Dev Client مع دعم التشغيل في الخلفية والتحكم من شاشة القفل.

## المميزات الرئيسية

### 🎵 مشغل موسيقى متقدم
- تشغيل الموسيقى في الخلفية
- التحكم من شاشة القفل والإشعارات
- دعم قوائم التشغيل المتعددة
- أنماط التكرار والخلط

### 📱 واجهة مستخدم حديثة
- تصميم عصري مع نظام ألوان متدرج
- تأثيرات بصرية وانتقالات ناعمة
- تصميم متجاوب لجميع أحجام الشاشات
- دعم الوضع المظلم

### 💾 إدارة البيانات المتقدمة
- تخزين دائم للمفضلة والإعدادات
- تنزيل وتخزين الملفات الصوتية محلياً
- كاش ذكي للبيانات والصوتيات
- إدارة قوائم التشغيل

### 🔍 البحث والاستكشاف
- بحث سريع في الأغاني والفنانين
- عرض النتائج بأداء عالي
- تصفية وترتيب متقدم

## التقنيات المستخدمة

### Core Framework
- **React Native** - إطار العمل الأساسي
- **Expo Dev Client** - للدعم الأصلي للمكتبات
- **TypeScript** - للأمان في الكتابة

### إدارة الحالة والبيانات
- **Zustand** - إدارة الحالة المحلية
- **React Query** - جلب البيانات والكاش
- **AsyncStorage** - التخزين الدائم

### مشغل الصوت
- **react-native-track-player** - المشغل الأساسي
- **expo-av** - دعم إضافي للصوت
- **expo-file-system** - إدارة الملفات

### واجهة المستخدم
- **React Navigation** - التنقل بين الشاشات
- **FlashList** - عرض القوائم بأداء عالي
- **Expo Vector Icons** - الأيقونات

## متطلبات التشغيل

### البيئة المطلوبة
- Node.js 16+ 
- Expo CLI
- EAS CLI
- حساب Expo

### للتطوير المحلي
- Android Studio (للأندرويد)
- Xcode (لـ iOS)
- جهاز أو محاكي

## التثبيت والإعداد

### 1. تثبيت المتطلبات
```bash
npm install -g @expo/cli eas-cli
```

### 2. تثبيت التبعيات
```bash
npm install
```

### 3. إعداد EAS Build
```bash
eas login
eas build:configure
```

### 4. بناء Development Build
```bash
# للأندرويد
eas build --profile development --platform android

# لـ iOS  
eas build --profile development --platform ios
```

### 5. تثبيت التطبيق المبني
- حمل التطبيق من رابط EAS Build
- ثبته على جهازك أو المحاكي

### 6. تشغيل التطبيق
```bash
npm start
```

## بنية المشروع

```
├── screens/           # شاشات التطبيق
│   ├── HomeScreen.tsx
│   ├── SearchScreen.tsx
│   ├── PlayerScreen.tsx
│   ├── FavoritesScreen.tsx
│   └── SettingsScreen.tsx
├── store/             # إدارة الحالة
│   ├── playerStore.ts
│   └── favoritesStore.ts
├── services/          # الخدمات
│   ├── trackPlayerService.ts
│   └── audioDownloadService.ts
├── hooks/             # React Hooks
│   └── useTrackPlayer.ts
├── types/             # تعريفات TypeScript
│   └── music.ts
├── navigation/        # التنقل
│   └── MainNavigator.tsx
└── providers/         # مقدمي السياق
    └── QueryProvider.tsx
```

## الاستخدام

### تشغيل الموسيقى
1. افتح التطبيق
2. اختر أغنية من الصفحة الرئيسية
3. استخدم أزرار التحكم في المشغل
4. تحكم من شاشة القفل أو الإشعارات

### إدارة المفضلة
1. اضغط على أيقونة القلب بجانب أي أغنية
2. اعرض المفضلة من التبويب المخصص
3. شغل جميع المفضلة بضغطة واحدة

### البحث
1. انتقل لتبويب البحث
2. اكتب اسم الأغنية أو الفنان
3. اختر من النتائج للتشغيل

### الإعدادات
- فعل/إلغاء التحميل التلقائي
- اختيار جودة الصوت
- إدارة التخزين المحلي
- تصدير المفضلة

## ملاحظات مهمة

### Native Modules
هذا التطبيق يستخدم `react-native-track-player` الذي يتطلب Native code، لذلك:
- لا يعمل مع Expo Go العادي
- يحتاج Development Build عبر EAS
- يتطلب تثبيت التطبيق المبني على الجهاز

### الأذونات المطلوبة
- **Android**: `FOREGROUND_SERVICE`, `WAKE_LOCK`
- **iOS**: `UIBackgroundModes` للصوت

### التشغيل في الخلفية
التطبيق مُعد للتشغيل في الخلفية مع:
- إشعارات التحكم
- دعم شاشة القفل
- أزرار السماعات الخارجية

## التطوير والمساهمة

### إضافة ميزات جديدة
1. أنشئ branch جديد
2. طور الميزة مع الاختبارات
3. تأكد من التوافق مع Native modules
4. اختبر على الأجهزة الحقيقية

### اختبار الأداء
- استخدم FlashList للقوائم الكبيرة
- راقب استهلاك الذاكرة
- اختبر التشغيل في الخلفية

## النشر

### Build للإنتاج
```bash
# Android
eas build --profile production --platform android

# iOS
eas build --profile production --platform ios
```

### Submit للمتاجر
```bash
eas submit --platform android
eas submit --platform ios
```

## الدعم والمساعدة

للحصول على المساعدة:
- راجع [وثائق Expo](https://docs.expo.dev/)
- تحقق من [وثائق react-native-track-player](https://react-native-track-player.js.org/)
- ابحث في [مجتمع Expo](https://forums.expo.dev/)

## الترخيص

هذا المشروع مرخص تحت رخصة MIT.
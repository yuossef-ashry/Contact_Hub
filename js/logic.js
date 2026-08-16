// ============================================================================
// ==================== قسم المتغيرات العامة (Global Variables) ====================
// ============================================================================

// هنا بنجيب عنصر input الخاص برفع صورة جهة الاتصال من الـ DOM باستخدام الـ id بتاعه
// الهدف: نقدر نتحكم في قيمة الحقل ده لما نضيف أو نعدل جهة اتصال
var contactImageInput = document.getElementById("image-input");

// هنا بنجيب عنصر input الخاص باسم جهة الاتصال
// الهدف: نقرأ الاسم اللي المستخدم بيدخله ونتحقق من صحته
var contactNameInput = document.getElementById("name-input");

// هنا بنجيب عنصر input الخاص برقم التليفون
// الهدف: نقرأ الرقم ونتحقق إنه رقم مصري صحيح ونمنع التكرار
var contactPhoneInput = document.getElementById("phone-input");

// هنا بنجيب عنصر input الخاص بالإيميل
// الهدف: نقرأ الإيميل ونتحقق من صحة تنسيقه (format)
var contactEmailInput = document.getElementById("email-input");

// هنا بنجيب عنصر input الخاص بالعنوان
// الهدف: نقرأ العنوان اللي المستخدم عايز يحفظه مع جهة الاتصال
var contactAddressInput = document.getElementById("address-input");

// هنا بنجيب عنصر select/input الخاص بمجموعة جهة الاتصال (مثلاً: عيلة، شغل، أصدقاء)
// الهدف: نصنف جهات الاتصال في مجموعات مختلفة
var contactGroupInput = document.getElementById("group-input");

// هنا بنجيب عنصر textarea الخاص بالملاحظات
// الهدف: نخزن أي ملاحظات إضافية عن جهة الاتصال
var contactNotesInput = document.getElementById("notes-input");

// هنا بنجيب عنصر checkbox الخاص بتعليم جهة الاتصال كمفضلة (Favorite)
// الهدف: نعرف هل جهة الاتصال دي مفضلة ولا لأ
var contactFavoriteInput = document.getElementById("favorite-checkbox-input");

// هنا بنجيب عنصر checkbox الخاص بتعليم جهة الاتصال كطوارئ (Emergency)
// الهدف: نعرف هل جهة الاتصال دي للطوارئ ولا لأ
var contactEmergencyInput = document.getElementById("emergency-checkbox-input");

// هنا بنجيب عنصر input الخاص بمربع البحث
// الهدف: نقرأ النص اللي المستخدم بيكتبه عشان نبحث في جهات الاتصال
var seacrhInput = document.getElementById("searchInput");

// ============================================================================
// ==================== مصفوفة جهات الاتصال (Contacts Array) ====================
// ============================================================================

// هنا بنعرف مصفوفة فاضية هنخزن فيها كل جهات الاتصال
// كل عنصر في المصفوفة ده هيكون object فيه بيانات جهة الاتصال
var contactsList = [];

// متغيرات هنستخدمها لاحقاً لعدد جهات الاتصال المفضلة والطوارئ
var totalFavoriteContacts = "";
var totalEmergencyContacts = "";

// ============================================================================
// ==================== تحميل البيانات من localStorage عند فتح الصفحة ==========
// ============================================================================

// بنشوف هل فيه بيانات محفوظة قبل كده في localStorage باسم "contactsList"
// localStorage ده مكان في المتصفح بنقدر نحفظ فيه بيانات تفضل موجودة حتى لو قفلنا الصفحة
if (localStorage.getItem("contactsList") != null) {
  // لو فيه بيانات، بنقراها من localStorage (بترجع كـ string) ونحولها لـ JavaScript object/array
  // JSON.parse بيحول النص (string) لـ array of objects تاني
  contactsList = JSON.parse(localStorage.getItem("contactsList"));
}

// بنستدعي دالة showContacts() عشان نعرض كل جهات الاتصال اللي اتحملت على الشاشة
showContacts();

// ============================================================================
// ==================== دالة إغلاق الـ Modal ومسح الحقول =======================
// ============================================================================

// الدالة دي بتقفل الـ Modal (النافذة المنبثقة) بعد ما نضيف جهة اتصال
function closeContactModal() {
  // بنستدعي دالة clearInputs() عشان نفضي كل الحقول
  clearInputs();
  // بنضغط على زرار الإغلاق في الـ Modal عشان يتقفل
  document.getElementById("modal-close-btn").click();
}

// ============================================================================
// ==================== دالة مسح/تفريغ كل الحقول (Clear Inputs) ================
// ============================================================================

// الدالة دي بتفضي كل حقول الإدخال وترجعهم لحالتهم الأصلية
// بنستخدمها بعد ما نضيف جهة اتصال جديدة أو لما نلغي العملية
function clearInputs() {
  // بنفضي قيمة حقل الاسم (نخليها string فاضي)
  contactNameInput.value = "";
  // بنفضي قيمة حقل الصورة (نلغي أي ملف تم اختياره)
  contactImageInput.value = "";
  // بنفضي قيمة حقل العنوان
  contactAddressInput.value = "";
  // بنفضي قيمة حقل الإيميل
  contactEmailInput.value = "";
  // بنلغي علامة checkbox الطوارئ (نخليها unchecked)
  contactEmergencyInput.checked = false;
  // بنلغي علامة checkbox المفضلة (نخليها unchecked)
  contactFavoriteInput.checked = false;
  // بنفضي قيمة حقل الملاحظات
  contactNotesInput.value = "";
  // بنفضي قيمة حقل رقم التليفون
  contactPhoneInput.value = "";
  // بنرجع حقل المجموعة للقيمة الافتراضية "no-group"
  contactGroupInput.value = "no-group";

  // =========================================================================
  // بنشيل كلاسات التحقق (validation classes) من حقل الإيميل
  // "is-valid" = الإيميل صحيح (أخضر)
  // "is-invalid" = الإيميل غلط (أحمر)
  // بنشيلهم عشان لما نفتح الـ Modal تاني ميبقاش فيه ألوان validation قديمة
  contactEmailInput.classList.remove("is-valid");
  contactEmailInput.classList.remove("is-invalid");

  // بنشيل كلاسات التحقق من حقل الصورة
  contactImageInput.classList.remove("is-valid");
  contactImageInput.classList.remove("is-invalid");

  // بنشيل كلاسات التحقق من حقل الاسم
  contactNameInput.classList.remove("is-valid");
  contactNameInput.classList.remove("is-invalid");

  // بنشيل كلاسات التحقق من حقل رقم التليفون
  contactPhoneInput.classList.remove("is-valid");
  contactPhoneInput.classList.remove("is-invalid");
}

// ============================================================================
// ==================== دالة استخراج الأحرف الأولى من الاسم =====================
// ============================================================================

// الدالة دي بتاخد اسم جهة الاتصال وترجع الأحرف الأولى منه
// مثلاً: "Ahmed Mohamed" → "AM"
// بنستخدمها عشان نعرضها مكان الصورة لو المستخدم مرفعش صورة
function getInitials(nameInputValue) {
  // بنعرف متغير فاضي هنخزن فيه الأحرف الأولى
  var nameInitials = "";

  // بنقسم الاسم لكلمات منفصلة باستخدام المسافة (" ") كفاصل
  // trim() بتشيل المسافات الفاضية من الأول والآخر
  // split(" ") بترجع array فيها كل كلمة لوحدها
  var nameParts = nameInputValue.trim().split(" ");

  // بنجيب الحرف الأول من الكلمة الأولى ونحوله لـ uppercase (كبتل)
  // charAt(0) بترجع أول حرف في الكلمة
  // لو مفيش كلمة أولى (undefined)، نرجع string فاضي
  var firstInitial = nameParts[0] ? nameParts[0].charAt(0).toUpperCase() : "";

  // بنجيب الحرف الأول من الكلمة التانية ونحوله لـ uppercase
  var secondInitial = nameParts[1] ? nameParts[1].charAt(0).toUpperCase() : "";

  // بنجمع الحرفين مع بعض
  nameInitials = firstInitial + secondInitial;

  // بنرجع النتيجة
  return nameInitials;
}

// ============================================================================
// ==================== دالة توحيد/تنظيف رقم التليفون المصري ===================
// ============================================================================

// الدالة دي بتاخد رقم تليفون وترجع نسخة موحدة منه
// الهدف: نقدر نقارن بين أرقام مختلفة (مثلاً: +20100... و 0100... و 0020100...)
// كلهم يبقوا نفس الشكل بعد التنظيف: 0100...
function normalizePhone(phone) {
  // أولاً بنشيل أي مسافات فاضية من أول وآخر الرقم
  var cleaned = phone.trim();

  // لو الرقم بيبدأ بـ "+20" (صيغة دولية)، بنشيل "+20" ونخلي باقي الرقم
  if (cleaned.startsWith("+20")) {
    cleaned = cleaned.slice(3); // slice(3) بيشيل أول 3 حروف
  }
  // لو الرقم بيبدأ بـ "0020"، بنشيل "0020"
  else if (cleaned.startsWith("0020")) {
    cleaned = cleaned.slice(4); // بيشيل أول 4 حروف
  }
  // لو الرقم بيبدأ بـ "20" وطوله 12 رقم (يعني مثلاً: 20100xxxxxxxx)، بنشيل "20"
  else if (cleaned.startsWith("20") && cleaned.length === 12) {
    cleaned = cleaned.slice(2); // بيشيل أول حرفين
  }

  // لو بعد التنظيف الرقم مش بيبدأ بـ "0"، بنضيف "0" في الأول
  // عشان كل الأرقام المصرية بتبدأ بـ 0
  if (!cleaned.startsWith("0")) {
    cleaned = "0" + cleaned;
  }

  // بنرجع الرقم بعد ما اتنظف وتوحد
  return cleaned;
}

// ============================================================================
// ==================== دالة إضافة جهة اتصال جديدة =============================
// ============================================================================

// الدالة دي بتضيف جهة اتصال جديدة للمصفوفة وتحفظها في localStorage
function addcontact() {
  // أولاً بنتحقق إن الاسم والإيميل والتليفون صحيحين
  // validName(), validEmail(), validPhone() بترجع true أو false
  if (validName() && validEmail() && validPhone()) {
    // بنعمل object جديد فيه كل بيانات جهة الاتصال
    var newContact = {
      // بنقرأ قيمة حقل الاسم
      name: contactNameInput.value,
      // بنقرأ قيمة حقل الإيميل
      email: contactEmailInput.value,
      // بنقرأ قيمة حقل التليفون ونشيل المسافات الفاضية
      phone: contactPhoneInput.value.trim(),
      // بنقرأ قيمة حقل الملاحظات
      notes: contactNotesInput.value,
      // بنقرأ حالة checkbox الطوارئ (true أو false)
      emergency: contactEmergencyInput.checked,
      // بنقرأ حالة checkbox المفضلة (true أو false)
      favorite: contactFavoriteInput.checked,
      // بنقرأ قيمة حقل العنوان
      address: contactAddressInput.value,
      // بنقرأ قيمة حقل المجموعة
      group: contactGroupInput.value,
      // هنا بنتعامل مع الصورة:
      // لو المستخدم اختار ملف (files[0] موجود)، بنحفظ مسار الصورة
      // لو مفيش ملف، بنحط null
      image: contactImageInput.files[0]
        ? `./images/${contactImageInput.files[0].name}`
        : null,
    };

    // =========================================================================
    // تحقق إضافي: لو الاسم فاضي، نمنع الإضافة ونظهر رسالة خطأ
    // =========================================================================
    if (newContact.name == "") {
      // Swal.fire بيظهر رسالة منبثقة جميلة (من مكتبة SweetAlert2)
      Swal.fire({
        icon: "error",      // أيقونة خطأ
        title: "Missing Name", // عنوان الرسالة
        text: "Please enter a name for the contact!", // نص الرسالة
      });
      return; // بنخرج من الدالة ومكملش
    }

    // =========================================================================
    // تحقق إضافي: لو رقم التليفون فاضي، نمنع الإضافة
    // =========================================================================
    if (newContact.phone == "") {
      Swal.fire({
        icon: "error",
        title: "Missing Phone Number",
        text: "Please enter a Phone Number !",
      });
      return;
    }

    // =========================================================================
    // تحقق: نمنع تكرار رقم التليفون
    // بنلف على كل جهات الاتصال الموجودة ونشوف هل الرقم ده موجود قبل كده ولا لأ
    // =========================================================================
    for (var i = 0; i < contactsList.length; i++) {
      // بنقارن الرقم الجديد (بعد التنظيف) برقم كل جهة اتصال موجودة (بعد التنظيف)
      if (
        normalizePhone(newContact.phone) ===
        normalizePhone(contactsList[i].phone)
      ) {
        Swal.fire({
          icon: "error",
          title: "Duplicate Phone Number",
          // بنعرض اسم جهة الاتصال اللي عندها نفس الرقم
          text: `A contact with this phone number already exists: ${contactsList[i].name}`,
        });
        return; // بنخرج من الدالة ومكملش
      }
    }

    // =========================================================================
    // لو وصلنا هنا يبقى كل التحققات عدت بنجاح
    // =========================================================================

    // بنضيف جهة الاتصال الجديدة لآخر المصفوفة
    contactsList.push(newContact);

    // بنفضي الحقول عشان نجهزهم لإضافة جديدة
    clearInputs();

    // بنستدعي دالة showContacts() عشان نعرض جهات الاتصال المحدثة على الشاشة
    showContacts();

    // بنطبع المصفوفة في console للتأكد
    console.log(contactsList);

    // بنحفظ المصفوفة في localStorage عشان البيانات تفضل موجودة بعد تحديث الصفحة
    // JSON.stringify بيحول الـ array لـ string عشان localStorage يقدر يخزنه
    localStorage.setItem("contactsList", JSON.stringify(contactsList));

    // بنقفل الـ Modal
    document.getElementById("modal-close-btn").click();

    // بنظهر رسالة نجاح
    Swal.fire({
      icon: "success",
      title: "Added",
      text: "Contact has been added successfully",
      showConfirmButton: false, // مش بنعرض زرار OK
      timer: 1500, // الرسالة تختفي بعد 1.5 ثانية
    });
  }
}

// ============================================================================
// ==================== دالة عرض جهات الاتصال (Show Contacts) ==================
// ============================================================================

// الدالة دي هي أهم دالة في التطبيق
// بتلف على كل جهات الاتصال في المصفوفة وتبني HTML لكل واحدة وتعرضها
function showContacts() {
  // بنعرف متغير string فاضي هنخزن فيه كل الـ HTML اللي هنبنيه
  var contactCard = "";

  // بنلف على كل عنصر في مصفوفة contactsList
  for (var i = 0; i < contactsList.length; i++) {

    // =======================================================================
    // بناء HTML للصورة أو الأحرف الأولى
    // =======================================================================
    // لو جهة الاتصال عندها صورة (image مش null)، بنعرض صورة
    // لو مفيش صورة، بنعرض الأحرف الأولى من الاسم (Initials)
    var imageMarkup = contactsList[i].image
      ? `<img class="contact-image" src="${contactsList[i].image}" alt="user-image">`
      : `<span class="contact-name-letters">${getInitials(contactsList[i].name)}</span>`;

    // =======================================================================
    // بناء HTML للعنوان
    // =======================================================================
    // لو فيه عنوان، بنعرضه مع الأيقونة
    // لو مفيش عنوان، بنخفي العنصر بالكامل باستخدام class "d-none" (من Bootstrap)
    var addressMarkup = contactsList[i].address
      ? `<span class="address-icon details-icon"> <i class="fa-solid fa-location-dot"></i></span>
        <p class="address details-content">${contactsList[i].address}</p>`
      : `<span class="address-icon details-icon d-none m-0 p-0"> <i class="fa-solid fa-location-dot"></i></span>
        <p class="address details-content d-none m-0 p-0">${contactsList[i].address}</p>`;

    // =======================================================================
    // بناء HTML للإيميل
    // =======================================================================
    // نفس الفكرة: لو فيه إيميل نعرضه، لو مفيش نخفيه
    var emailMarkup = contactsList[i].email
      ? `<span class="email-icon details-icon"> <i class="fa-solid fa-envelope"></i> </span>
        <p class="email details-content">${contactsList[i].email}</p>`
      : `<span class="email-icon details-icon d-none m-0 p-0""> <i class="fa-solid fa-envelope"></i> </span>
        <p class="email details-content d-none m-0 p-0"">${contactsList[i].email}</p>`;

    // =======================================================================
    // تحديد الكلاسات حسب حالة المفضلة والطوارئ
    // =======================================================================
    // لو جهة الاتصال مفضلة، نضيف كلاس "favorite-activated" (عشان نغير لون الزرار)
    var favoriteClass = contactsList[i].favorite ? "favorite-activated" : "";
    // لو جهة الاتصال للطوارئ، نضيف كلاس "emergency-activated"
    var emergencyClass = contactsList[i].emergency ? "emergency-activated" : "";

    // =======================================================================
    // تحديد الكلاسات للأيقونات اللي فوق الصورة
    // =======================================================================
    // لو مفضلة، نعرض أيقونة النجمة (مش بنخفيها)
    var favoriteIconClass = contactsList[i].favorite ? "" : "d-none";
    // لو للطوارئ، نعرض أيقونة القلب
    var emergencyIconClass = contactsList[i].emergency ? "" : "d-none";
    // لو للطوارئ، نعرض كلمة "Emergency" جنب المجموعة
    var emergencyWordClass = contactsList[i].emergency ? "" : "d-none";

    // =======================================================================
    // بناء كارت جهة الاتصال بالكامل باستخدام Template Literal (backticks ``)
    // =======================================================================
    contactCard += `
        <div class="contact-card col-lg-6 col-md-6 col-sm-12">
            <div class="contact-card-inner">
                <!-- ====== الجزء العلوي: الصورة والاسم والتليفون ====== -->
                <div class="contact-title d-flex gap-3">
                    <div class="contact-name-letters-div">
                        <!-- أيقونة المفضلة (تظهر لو جهة الاتصال مفضلة) -->
                        <span class="favorite-icon contact-icon ${favoriteIconClass}">
                        <i class="fa-solid fa-star"></i>
                        </span>
                        <!-- الصورة أو الأحرف الأولى -->
                          ${imageMarkup}
                        <!-- أيقونة الطوارئ (تظهر لو جهة الاتصال للطوارئ) -->
                        <span class="emergency-icon contact-icon ${emergencyIconClass}">
                        <i class="fa-solid fa-heart-pulse"></i>
                        </span>
                    </div>
                    <div class="contact-name-phone">
                        <!-- اسم جهة الاتصال -->
                        <p class="contact-name">${contactsList[i].name}</p>
                        <!-- رقم التليفون مع أيقونة -->
                        <div class="contact-phone-div d-flex gap-2">
                            <span class="phone-icon">
                                <i class="fa-solid fa-phone"></i>
                            </span>
                            <span class="contact-phone-number">${contactsList[i].phone}</span>
                        </div>
                    </div>
                </div>
                <!-- ====== الجزء الأوسط: التفاصيل (إيميل، عنوان، مجموعة) ====== -->
                <div class="contact-details-div mt-2">
                    <div class="contact-email-address-div">
                        <div class="contact-email contact-details d-flex gap-2">
                           ${emailMarkup}
                        </div>
                        <div class="contact-address contact-details d-flex gap-2">
                            ${addressMarkup}
                        </div>
                    </div>
                    <div class="other-deatils-div d-flex gap-2">
                        <!-- اسم المجموعة -->
                        <span class="group-type">${contactsList[i].group}</span>
                        <!-- كلمة Emergency (تظهر لو جهة الاتصال للطوارئ) -->
                        <span class="emergency-word ${emergencyWordClass}">
                        <i class="fa-solid fa-heart-pulse"></i>
                        Emergency
                        </span>
                    </div>
                </div>  
                <!-- ====== الجزء السفلي: الأزرار ====== -->
                <div class="contact-buttons d-flex justify-content-between mt-3">
                    <!-- أزرار الاتصال والإيميل -->
                    <div class="email-phone-buttons">
                        <!-- زرار الاتصال - href="tel:" بيفتح تطبيق الاتصال في الموبايل -->
                        <a href="tel:${contactsList[i].phone}" class="btn phone-btn" title="Call" >
                            <i class="fa-solid fa-phone"></i>
                        </a>
                        <!-- زرار الإيميل - href="mailto:" بيفتح تطبيق الإيميل -->
                        <a href="mailto:${contactsList[i].email}" class="btn email-btn" title="Email">
                        <i class="fa-solid fa-envelope"></i>
                        </a>
                    </div>
                    <!-- أزرار التحديث والحذف والمفضلة والطوارئ -->
                    <div class="update-delete-buttons">
                        <!-- زرار المفضلة - onclick بينادي دالة addRemoveToFavorite -->
                        <button onclick="addRemoveToFavorite(${i},this)" class="btn favorite-btn ${favoriteClass}" id="favorite-btn" title="Favorite">
                        <i class="fa-solid fa-star"></i>
                        </button>
                        <!-- زرار الطوارئ - onclick بينادي دالة addRemoveToEmergency -->
                        <button onclick="addRemoveToEmergency(${i},this)" class="btn emergency-btn ${emergencyClass}" id="emergency-btn" title="Emergency">
                        <i class="fa-solid fa-heart-pulse"></i>
                        </button>
                        <!-- زرار التعديل - onclick بينادي دالة updateContact -->
                        <button type="button" onclick="updateContact(${i})" class="btn update-btn" title="Update" aria-current="page" data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <i class="fa-solid fa-pen"></i>
                        </button>
                        <!-- زرار الحذف - onclick بينادي دالة deleteContact -->
                        <button onclick="deleteContact(${i})" class="btn delete-btn" title="Delete">
                        <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
  }

  // بعد ما بنخلص اللوب، بنحط كل الـ HTML اللي اتبني في العنصر اللي id بتاعه "all-contacts-cards"
  document.getElementById("all-contacts-cards").innerHTML = contactCard;

  // بنستدعي دوال العد عشان نحدث الأرقام المعروضة
  countTotalFavoriteContacts();
  countTotalContacts();
  countTotalEmergencyContacts();

  // بنستدعي دوال عرض المفضلات والطوارئ في الأقسام الخاصة بيهم
  makeContactFavorite();
  makeContactEmergency();
}

// ============================================================================
// ==================== دالة عدد إجمالي جهات الاتصال ==========================
// ============================================================================

// الدالة دي بتحسب عدد كل جهات الاتصال وتعرضه في الكارت الخاص بالإجمالي
function countTotalContacts() {
  // بنجيب عدد عناصر المصفوفة (ده = عدد جهات الاتصال)
  var totalContactsNumber = contactsList.length;

  // بنبني HTML للعنوان (TOTAL + الرقم)
  var totalContactSpan = "";
  totalContactSpan = `
    <h5>TOTAL</h5>
    <span class="total-number">${totalContactsNumber}</span>
  `;
  // بنحطه في العنصر المناسب
  document.getElementById("contacts-summetion-card-title").innerHTML =
    totalContactSpan;

  // بنبني HTML للنص الوصفي تحت العنوان
  var totalContactParagraph = "";
  totalContactParagraph = `
   <p>Manage and organize your ${totalContactsNumber} contacts</p> 
  `;
  document.getElementById("total-contacts-no").innerHTML =
    totalContactParagraph;
}

// ============================================================================
// ==================== دالة عدد جهات الاتصال المفضلة =========================
// ============================================================================

// الدالة دي بتحسب عدد جهات الاتصال اللي favorite = true
function countTotalFavoriteContacts() {
  // بنبدأ العداد من صفر
  var totalFavoriteContacts = 0;

  // بنلف على كل جهات الاتصال
  for (var i = 0; i < contactsList.length; i++) {
    // لو جهة الاتصال دي مفضلة، نزود العداد بواحد
    if (contactsList[i].favorite === true) {
      totalFavoriteContacts += 1;
    }
  }

  // بنبني HTML ونحطه في الكارت الخاص بالمفضلات
  var totalFavoriteContactSpan = "";
  totalFavoriteContactSpan = `
     <h5>Favorites</h5>
     <span class="total-number">${totalFavoriteContacts}</span>
    `;
  document.getElementById("contacts-summetion-favorite-card-title").innerHTML =
    totalFavoriteContactSpan;
}

// ============================================================================
// ==================== دالة عدد جهات اتصال الطوارئ ===========================
// ============================================================================

// الدالة دي بتحسب عدد جهات الاتصال اللي emergency = true
function countTotalEmergencyContacts() {
  var totalEmergencyContacts = 0;

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].emergency === true) {
      totalEmergencyContacts += 1;
    }
  }

  var totalEmergencyContactSpan = "";
  totalEmergencyContactSpan = `
     <h5>Emergency</h5>
     <span class="total-number">${totalEmergencyContacts}</span>
    `;
  document.getElementById("contacts-summetion-emergency-card-title").innerHTML =
    totalEmergencyContactSpan;
}

// ============================================================================
// ==================== دالة حذف جهة اتصال =====================================
// ============================================================================

// الدالة دي بتحذف جهة اتصال من المصفوفة بعد ما تسأل المستخدم للتأكيد
function deleteContact(index) {
  // SweetAlert2 بتظهر رسالة تأكيد قبل الحذف
  Swal.fire({
    title: "Delete Contact?", // عنوان الرسالة
    text: "Are you sure you want to delete Tina? This action cannot be undone.", // نص التحذير
    confirmButtonText: "Yes, delete it!", // نص زرار التأكيد
    confirmButtonColor: "#dc2626", // لون زرار التأكيد (أحمر)
    showCancelButton: true, // بنعرض زرار إلغاء
  }).then((result) => {
    // .then() بتنفذ كود بعد ما المستخدم يختار
    if (result.isConfirmed) {
      // لو المستخدم ضغط "Yes"
      Swal.fire("Deleted!", "Contact has been deleted successfully", "success");
      console.log("delete");

      // splice(index, 1) بتحذف عنصر واحد من المصفوفة عند الـ index المحدد
      contactsList.splice(index, 1);

      // بنحدث العرض على الشاشة
      showContacts();

      // بنحفظ المصفوفة المحدثة في localStorage
      localStorage.setItem("contactsList", JSON.stringify(contactsList));
    }
  });
  console.log(contactsList);
}

// ============================================================================
// ==================== متغير عام لتخزين index جهة الاتصال اللي بنعدلها =======
// ============================================================================

// بنستخدم المتغير ده عشان نعرف جهة الاتصال رقم كام اللي بنعدلها حالياً
var contactIndex = 0;

// ============================================================================
// ==================== دالة تحضير جهة الاتصال للتعديل =========================
// ============================================================================

// الدالة دي بتجهز الـ Modal للتعديل:
// بتملى الحقول ببيانات جهة الاتصال المختارة وتغير الأزرار
function updateContact(index) {
  // بنحفظ الـ index في المتغير العام عشان نستخدمه لاحقاً في saveContact()
  contactIndex = index;
  console.log("update" + index);

  // بنجيب جهة الاتصال اللي عايزين نعدلها من المصفوفة
  var updateContact = contactsList[index];

  // بنملى كل حقول الإدخال ببيانات جهة الاتصال
  contactNameInput.value = updateContact.name;
  contactAddressInput.value = updateContact.address;
  contactEmailInput.value = updateContact.email;
  contactEmergencyInput.checked = updateContact.emergency;
  contactFavoriteInput.checked = updateContact.favorite;
  contactNotesInput.value = updateContact.notes;
  contactPhoneInput.value = updateContact.phone;
  contactGroupInput.value = updateContact.group;

  // بنخفي زرار "Add" (الإضافة الأولى)
  document.getElementById("save-for-first-time-btn").classList.add("d-none");
  // بنظهر زرار "Update" (التحديث)
  document
    .getElementById("update-for-second-time-btn")
    .classList.remove("d-none");
}

// ============================================================================
// ==================== دالة حفظ التعديلات على جهة الاتصال =====================
// ============================================================================

// الدالة دي بتنفذ التعديل على جهة الاتصال اللي اخترناها
function saveContact() {
  // بنحفظ الصورة القديمة عشان لو المستخدم مرفعش صورة جديدة نفضل محتفظين بالقديمة
  var existingImage = contactsList[contactIndex].image;

  // بنتحقق من صحة البيانات زي ما عملنا في الإضافة
  if (validName() && validEmail() && validPhone()) {
    // بنعمل object جديد بالبيانات المعدلة
    var newContact = {
      name: contactNameInput.value,
      email: contactEmailInput.value,
      phone: contactPhoneInput.value,
      notes: contactNotesInput.value,
      emergency: contactEmergencyInput.checked,
      favorite: contactFavoriteInput.checked,
      address: contactAddressInput.value,
      group: contactGroupInput.value,
      // لو المستخدم اختار صورة جديدة، نستخدمها
      // لو مفيش صورة جديدة، نحتفظ بالصورة القديمة
      image: contactImageInput.files[0]
        ? `./images/${contactImageInput.files[0].name}`
        : existingImage,
    };

    // نفس التحققات اللي في الإضافة
    if (newContact.name == "") {
      Swal.fire({
        icon: "error",
        title: "Missing Name",
        text: "Please enter a name for the contact!",
      });
      return;
    }
    if (newContact.phone == "") {
      Swal.fire({
        icon: "error",
        title: "Missing Phone Number",
        text: "Please enter a Phone Number !",
      });
      return;
    }

    // تحقق عدم تكرار الرقم (بس بنستثني جهة الاتصال اللي بنعدلها نفسها)
    for (var i = 0; i < contactsList.length; i++) {
      if (
        normalizePhone(newContact.phone) ===
          normalizePhone(contactsList[i].phone) &&
        i != contactIndex  // ده مهم: بنستثني نفس جهة الاتصال اللي بنعدلها
      ) {
        Swal.fire({
          icon: "error",
          title: "Duplicate Phone Number",
          text: `A contact with this phone number already exists: ${contactsList[i].name}`,
        });
        return;
      }
    }

    // splice(contactIndex, 1, newContact) بتحذف العنصر القديم عند الـ index
    // وتحط مكانه العنصر الجديد (المعدل)
    contactsList.splice(contactIndex, 1, newContact);

    console.log(contactsList);

    // بنحدث العرض
    showContacts();

    // بنفضي الحقول
    clearInputs();

    // بنحفظ في localStorage
    localStorage.setItem("contactsList", JSON.stringify(contactsList));

    // بنرجع الأزرار لوضعها الأصلي (زرار Add ظاهر، زرار Update مخفي)
    document
      .getElementById("save-for-first-time-btn")
      .classList.remove("d-none");
    document
      .getElementById("update-for-second-time-btn")
      .classList.add("d-none");

    // بنقفل الـ Modal
    document.getElementById("modal-close-btn").click();

    // رسالة نجاح
    Swal.fire({
      icon: "success",
      title: "Updated",
      text: "Contact has been updated successfully",
      showConfirmButton: false,
      timer: 1500,
    });
  }
}

// ============================================================================
// ==================== دالة البحث في جهات الاتصال =============================
// ============================================================================

// الدالة دي بتبحث في جهات الاتصال بالاسم أو الرقم أو الإيميل
// وبتعرض النتائج المطابقة فقط
function searchContact() {
  // بنقرأ النص اللي المستخدم كتبه في مربع البحث
  var searchText = seacrhInput.value;

  // بنتحقق إن النص صالح للبحث (مفيش حروف غريبة)
  if (validsearch()) {
    var contactCard = "";

    // بنلف على كل جهات الاتصال
    for (var i = 0; i < contactsList.length; i++) {
      // بنشوف هل الاسم بيحتوي على نص البحث (case insensitive)
      // أو الرقم بيحتوي على نص البحث
      // أو الإيميل بيحتوي على نص البحث
      if (
        contactsList[i].name
          .toLocaleLowerCase()   // بنحول لحروف صغيرة عشان البحث يبقى غير حساس لحالة الحروف
          .trim()                // بنشيل المسافات
          .includes(searchText.toLocaleLowerCase().trim()) ||
        contactsList[i].phone.trim().includes(searchText.trim()) ||
        contactsList[i].email
          .toLocaleLowerCase()
          .trim()
          .includes(searchText.toLocaleLowerCase().trim())
      ) {
        // ===================================================================
        // لو لقينا تطابق، بنبني نفس HTML بتاع الكارت بالظبط
        // (نفس الكود اللي في showContacts بالظبط)
        // ===================================================================
        var imageMarkup = contactsList[i].image
          ? `<img class="contact-image" src="${contactsList[i].image}" alt="user-image">`
          : `<span class="contact-name-letters">${getInitials(contactsList[i].name)}</span>`;

        var addressMarkup = contactsList[i].address
          ? `<span class="address-icon details-icon"> <i class="fa-solid fa-location-dot"></i></span>
          <p class="address details-content">${contactsList[i].address}</p>`
          : `<span class="address-icon details-icon d-none m-0 p-0"> <i class="fa-solid fa-location-dot"></i></span>
          <p class="address details-content d-none m-0 p-0">${contactsList[i].address}</p>`;

        var emailMarkup = contactsList[i].email
          ? `<span class="email-icon details-icon"> <i class="fa-solid fa-envelope"></i> </span>
          <p class="email details-content">${contactsList[i].email}</p>`
          : `<span class="email-icon details-icon d-none m-0 p-0""> <i class="fa-solid fa-envelope"></i> </span>`;

        var favoriteClass = contactsList[i].favorite
          ? "favorite-activated"
          : "";
        var emergencyClass = contactsList[i].emergency
          ? "emergency-activated"
          : "";

        var favoriteIconClass = contactsList[i].favorite ? "" : "d-none";
        var emergencyIconClass = contactsList[i].emergency ? "" : "d-none";
        var emergencyWordClass = contactsList[i].emergency ? "" : "d-none";

        contactCard += `
            <div class="contact-card col-lg-6 col-md-6 col-sm-12">
              <div class="contact-card-inner">
                  <div class="contact-title d-flex gap-3">
                      <div class="contact-name-letters-div">
                          <span class="favorite-icon contact-icon ${favoriteIconClass}">
                          <i class="fa-solid fa-star"></i>
                          </span>
                            ${imageMarkup}
                          <span class="emergency-icon contact-icon ${emergencyIconClass}">
                          <i class="fa-solid fa-heart-pulse"></i>
                          </span>
                      </div>
                      <div class="contact-name-phone">
                          <p class="contact-name">${contactsList[i].name}</p>
                          <div class="contact-phone-div d-flex gap-2">
                              <span class="phone-icon">
                                  <i class="fa-solid fa-phone"></i>
                              </span>
                              <span class="contact-phone-number">${contactsList[i].phone}</span>
                          </div>
                      </div>
                  </div>
                  <div class="contact-details-div mt-2">
                      <div class="contact-email-address-div">
                          <div class="contact-email contact-details d-flex gap-2">
                            ${emailMarkup}
                          </div>
                          <div class="contact-address contact-details d-flex gap-2">
                              ${addressMarkup}
                          </div>
                      </div>
                      <div class="other-deatils-div d-flex gap-2">
                          <span class="group-type">${contactsList[i].group}</span>
                          <span class="emergency-word ${emergencyWordClass}">
                          <i class="fa-solid fa-heart-pulse"></i>
                          Emergency
                          </span>
                      </div>
                  </div>  
                  <div class="contact-buttons d-flex justify-content-between mt-3">
                      <div class="email-phone-buttons">
                          <a href="tel:${contactsList[i].phone}" class="btn phone-btn" title="Call" >
                              <i class="fa-solid fa-phone"></i>
                          </a>
                          <a href="mailto:${contactsList[i].email}" class="btn email-btn" title="Email">
                          <i class="fa-solid fa-envelope"></i>
                          </a>
                      </div>
                      <div class="update-delete-buttons">
                          <button onclick="addRemoveToFavorite(${i},this)" class="btn favorite-btn ${favoriteClass}" id="favorite-btn" title="Favorite">
                          <i class="fa-solid fa-star"></i>
                          </button>
                          <button onclick="addRemoveToEmergency(${i},this)" class="btn emergency-btn ${emergencyClass}" id="emergency-btn" title="Emergency">
                          <i class="fa-solid fa-heart-pulse"></i>
                          </button>
                          <button type="button" onclick="updateContact(${i})" class="btn update-btn" title="Update" aria-current="page" data-bs-toggle="modal" data-bs-target="#exampleModal">
                          <i class="fa-solid fa-pen"></i>
                          </button>
                          <button onclick="deleteContact(${i})" class="btn delete-btn" title="Delete">
                          <i class="fa-solid fa-trash"></i>
                          </button>
                      </div>
                  </div>
              </div>
            </div>
     `;
      }
      // بنحط النتائج في العنصر المناسب
      document.getElementById("all-contacts-cards").innerHTML = contactCard;
    }
  }
}

// ============================================================================
// ==================== دالة التحقق من نص البحث ================================
// ============================================================================

// الدالة دي بتتحقق إن نص البحث مفيش فيه حروف غريبة أو رموز مش مسموح بيها
function validsearch() {
  // بنشيل المسافات الفاضية من أول وآخر النص
  var userText = seacrhInput.value.trim();

  // الـ Regex ده بيسمح بحروف إنجليزي (كبتل وصغير)، أرقام، مسافات، @، .، +، _، -
  var searchRegex = /^[A-Za-z0-9\s@.+_-]*$/;

  // test() بترجع true لو النص بيطابق الـ pattern
  if (searchRegex.test(userText)) {
    console.log("Search matchs");
    return true;
  } else {
    console.log("Search does not match");
  }
}

// ============================================================================
// ==================== دالة التحقق من صحة الاسم ===============================
// ============================================================================

// الدالة دي بتتحقق إن الاسم بيتبع القواعد دي:
// - يبدأ بحرف كبتل (A-Z)
// - طوله من 2 لـ 50 حرف
// - يحتوي على حروف إنجليزي ومسافات بس
function validName() {
  var userText = contactNameInput.value.trim();

  // الـ Regex:
  // ^[A-Z]       → يبدأ بحرف كبتل واحد
  // [A-Za-z ]    → بعده حروف (كبتل أو صغير) أو مسافات
  // {2,50}$      → إجمالي الطول من 2 لـ 50 (بما فيهم الحرف الأول)
  var nameRegex = /^[A-Z][A-Za-z ]{2,50}$/;

  if (nameRegex.test(userText)) {
    console.log("Name matchs");
    // بنضيف كلاس "is-valid" (أخضر) ونشيل "is-invalid" (أحمر)
    contactNameInput.classList.add("is-valid");
    contactNameInput.classList.remove("is-invalid");
    // بنخفي رسالة الخطأ
    document.getElementById("invalid-name").classList.add("d-none");
    return true;
  }
  // لو الحقل فاضي، بنعتبره صحيح (مش إلزامي)
  else if (userText.trim() == "") {
    console.log("Name is missing");
    contactNameInput.classList.remove("is-invalid");
    contactNameInput.classList.remove("is-valid");
    document.getElementById("invalid-name").classList.add("d-none");
    return true;
  }
  // لو الاسم غلط
  else {
    console.log("Name does not match");
    contactNameInput.classList.remove("is-valid");
    contactNameInput.classList.add("is-invalid");
    document.getElementById("invalid-name").classList.remove("d-none");
  }
}

// ============================================================================
// ==================== دالة التحقق من صحة الإيميل =============================
// ============================================================================

// الدالة دي بتتحقق إن الإيميل بيتبع الصيغة الصحيحة: something@domain.com
function validEmail() {
  var userText = contactEmailInput.value.trim();

  // الـ Regex:
  // [^\s@]+  → حروف مش مسافة ولا @ (الجزء قبل @)
  // @         → علامة @
  // [^\s@]+  → حروف مش مسافة ولا @ (الـ domain)
  // \.       → نقطة
  // [^\s@]+  → الحرف الأخير (com, net, org, إلخ)
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailRegex.test(userText)) {
    console.log("Email matchs");
    contactEmailInput.classList.add("is-valid");
    contactEmailInput.classList.remove("is-invalid");
    document.getElementById("invalid-email").classList.add("d-none");
    return true;
  }
  // الإيميل مش إلزامي (فاضي = صحيح)
  else if (userText.trim() == "") {
    console.log("Email is missing");
    contactEmailInput.classList.remove("is-invalid");
    contactEmailInput.classList.remove("is-valid");
    document.getElementById("invalid-email").classList.add("d-none");
    return true;
  }
  else {
    console.log("Email does not match");
    contactEmailInput.classList.remove("is-valid");
    contactEmailInput.classList.add("is-invalid");
    document.getElementById("invalid-email").classList.remove("d-none");
  }
}

// ============================================================================
// ==================== دالة التحقق من صحة رقم التليفون المصري =================
// ============================================================================

// الدالة دي بتتحقق إن الرقم رقم مصري صحيح
// الصيغ المقبولة:
// - +2010xxxxxxx, +2011xxxxxxx, +2012xxxxxxx, +2015xxxxxxx
// - 010xxxxxxx, 011xxxxxxx, 012xxxxxxx, 015xxxxxxx
// - 20010xxxxxxx, إلخ
function validPhone() {
  var userText = contactPhoneInput.value.trim();

  // الـ Regex:
  // ^(\+?20|0)   → يبدأ بـ +20 أو 20 أو 0
  // 1             → بعدها 1
  // [0125]        → بعدها 0 أو 1 أو 2 أو 5 (شركات المحمول في مصر)
  // [0-9]{8}$     → بعدها 8 أرقام
  var phoneRegex = /^(\+?20|0)1[0125][0-9]{8}$/;

  if (phoneRegex.test(userText)) {
    console.log("Phone Number matchs");
    contactPhoneInput.classList.add("is-valid");
    contactPhoneInput.classList.remove("is-invalid");
    document.getElementById("invalid-phone-number").classList.add("d-none");
    return true;
  }
  // الرقم مش إلزامي (فاضي = صحيح) - بس في الواقع الإضافة بتتحقق منه تاني
  else if (userText.trim() == "") {
    console.log("Phone number is missing");
    contactPhoneInput.classList.remove("is-invalid");
    contactPhoneInput.classList.remove("is-valid");
    document.getElementById("invalid-phone-number").classList.add("d-none");
    return true;
  }
  else {
    console.log("Phone Number does not match");
    contactPhoneInput.classList.remove("is-valid");
    contactPhoneInput.classList.add("is-invalid");
    document.getElementById("invalid-phone-number").classList.remove("d-none");
  }
}

// ============================================================================
// ==================== دالة إضافة/إزالة من المفضلة ============================
// ============================================================================

// الدالة دي بتقلب حالة المفضلة (toggle): لو true → false، ولو false → true
// index: رقم جهة الاتصال في المصفوفة
// btn: الزرار نفسه (عشان نغير لونه مباشرة)
function addRemoveToFavorite(index, btn) {
  if (contactsList[index].favorite == true) {
    // لو مفضلة، نشيلها من المفضلة
    contactsList[index].favorite = false;
    btn.classList.remove("favorite-activated");
  } else if (contactsList[index].favorite == false) {
    // لو مش مفضلة، نضيفها للمفضلة
    contactsList[index].favorite = true;
    btn.classList.add("favorite-activated");
  }
  // بنحفظ التغيير في localStorage
  localStorage.setItem("contactsList", JSON.stringify(contactsList));
  console.log(contactsList[index]);
  // بنحدث العرض عشان الأرقام والأيقونات تتغير
  showContacts();
}

// ============================================================================
// ==================== دالة إضافة/إزالة من الطوارئ ============================
// ============================================================================

// نفس الفكرة بالظبط بس للطوارئ
function addRemoveToEmergency(index, btn) {
  if (contactsList[index].emergency == true) {
    contactsList[index].emergency = false;
    btn.classList.remove("emergency-activated");
  } else if (contactsList[index].emergency == false) {
    contactsList[index].emergency = true;
    btn.classList.add("emergency-activated");
  }
  localStorage.setItem("contactsList", JSON.stringify(contactsList));
  console.log(contactsList[index]);
  showContacts();
}

// ============================================================================
// ==================== دالة عرض جهات الاتصال المفضلة في القسم الخاص ===========
// ============================================================================

// الدالة دي بتبني قائمة بجهات الاتصال المفضلة وتحطها في القسم الجانبي
function makeContactFavorite() {
  var favoriteCard = "";

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].favorite === true) {
      var imageMarkup = contactsList[i].image
        ? `<img class="contact-image" src="${contactsList[i].image}" alt="user-image">`
        : `<span class="contact-name-letters">${getInitials(contactsList[i].name)}</span>`;

      favoriteCard += `
          <a href="#" class="favorite-contact special-contact d-flex justify-content-between mt2">
            <div class="favorite-contact-name-div">
              <div class="favorite-contact-name special-contact-name d-flex gap-2">
                ${imageMarkup}
                <div class="favorite-contact-name-phone special-contact-name-phone">
                  <p class="contact-name"> ${contactsList[i].name}</p>
                  <p class="contact-phone">${contactsList[i].phone}</p>
                </div>
              </div>
            </div>
            <button type="button" class="call-btn btn" title="call">
                <i class="fa-solid fa-phone"></i>
            </button>
          </a>
        `;
    }
  }
  document.getElementById("favorite-details").innerHTML = favoriteCard;
}

// ============================================================================
// ==================== دالة عرض جهات اتصال الطوارئ في القسم الخاص =============
// ============================================================================

// نفس الفكرة بالظبط بس للطوارئ
function makeContactEmergency() {
  var emergencyCard = "";

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].emergency === true) {
      var imageMarkup = contactsList[i].image
        ? `<img class="contact-image" src="${contactsList[i].image}" alt="user-image">`
        : `<span class="contact-name-letters">${getInitials(contactsList[i].name)}</span>`;

      emergencyCard += `
            <a href="#" class="emergency-contact special-contact d-flex justify-content-between mt-2">
              <div class="emergency-contacts-name-div">
                <div class="emergency-contact-name special-contact-name d-flex gap-2">
                ${imageMarkup}
                <div class="emergency-contact-name-phone special-contact-name-phone">
                  <p class="contact-name">${contactsList[i].name}</p>
                  <p class="contact-phone">${contactsList[i].phone}</p>
                </div>
              </div>
              </div>
              <button type="button" class="call-btn btn" title="call">
                  <i class="fa-solid fa-phone"></i>
              </button>
            </a>
          `;
    }
  }
  document.getElementById("emergency-details").innerHTML = emergencyCard;
}

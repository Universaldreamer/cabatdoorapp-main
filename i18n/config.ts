import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  hi: {
    translation: {
      nav: {
        home: "होम",
        about: "बारे में",
        blog: "ब्लॉग",
        contact: "संपर्क करें",
        car: "कैब्स",
        admin: "एडमिन",
        signIn: "लॉगिन",
        signOut: "लॉगआउट"
      },
      hero: {
        title: "कैब बुक करें, कभी भी, कहीं भी",
        title_part1: "भरोसेमंद और सुरक्षित",
        title_part2: "नंबर 1 टैक्सी सर्विस",
        subtitle: "Safe और Affordable टैक्सी सर्विस आपके दरवाजे पर",
        cta: "अभी बुक करें",
        badge: "60 सेकंड में बुक करें",
        bookNow: "बुक करें",
        viewPricing: "प्राइसिंग देखें",
        scrollExplore: "नीचे देखें"
      },
      booking: {
        title: "अपनी राइड बुक करें",
        name: "आपका नाम",
        phone: "मोबाइल नंबर",
        phoneNumber: "मोबाइल नंबर",
        phonePlaceholder: "अपना 10 अंकों का नंबर डालें",
        phoneRequired: "मोबाइल नंबर भरना जरूरी है",
        phoneInvalid: "सही मोबाइल नंबर डालें",
        pickup: "पिकअप लोकेशन",
        destination: "ड्रॉप लोकेशन",
        datetime: "पिकअप डेट और टाइम",
        vehicle: "गाड़ी का टाइप",
        selectVehicle: "गाड़ी चुनें",
        calculate: "किराया चेक करें",
        book: "राइड कन्फर्म करें",
        distance: "दूरी",
        price: "किराया",
        tripType: "ट्रिप टाइप",
        oneWay: "वन वे (One Way)",
        roundTrip: "राउंड ट्रिप (Round Trip)",
        roundTripBenefits: "Round Trip के फायदे",
        roundTripDiscount: "वापसी पर 15% डिस्काउंट",
        sameDriver: "वही ड्राइवर रहेगा",
        flexibleReturn: "वापसी का समय आप चुनें",
        prioritySupport: "Priority सपोर्ट",
        save15Percent: "15% सेव करें",
        roundTripFareBreakdown: "Round Trip का किराया",
        minKmApplied: "न्यूनतम 260 km लागू",
        distanceCharge: "दूरी का चार्ज",
        driverAllowance: "ड्राइवर अलाउंस",
        totalFare: "कुल किराया",
        includes: "क्या शामिल है",
        bothWaysCovered: "आना और जाना शामिल",
        driverBataIncluded: "ड्राइवर का खर्चा शामिल",
        sameDriverGuaranteed: "वही ड्राइवर मिलेगा"
      },
      vehicles: {
        title: "हमारी गाड़ियां",
        subtitle: "अपनी जरूरत के हिसाब से कैब चुनें",
        capacity: "सीटें",
        people: "लोग",
        perKm: "प्रति km",
        upTo: "तक",
        persons: "सवारियां",
        distance: "दूरी",
        duration: "समय",
        extraDistance: "एक्स्ट्रा दूरी (लिमिट के बाद)",
        excludes: "इसमें शामिल नहीं",
        exclusionsList: "टोल, पार्किंग, स्टेट टैक्स"
      },
      testimonials: {
        title: "कस्टमर्स क्या कहते हैं"
      },
      footer: {
        description: "आपकी भरोसेमंद कैब सर्विस। 24/7 सेफ और आरामदायक सफर।",
        quickLinks: "क्विक लिंक्स",
        contact: "संपर्क करें",
        followUs: "फॉलो करें",
        rights: "All rights reserved.",
        services: "सर्विसेज"
      },
      theme: {
        light: "लाइट",
        dark: "डार्क"
      },
      admin: {
        dashboard: "एडमिन डैशबोर्ड",
        vehicles: "गाड़ियां",
        offers: "ऑफर्स",
        advertisements: "विज्ञापन",
        manage: "Manage",
        add: "शामिल करें",
        edit: "एडिट",
        delete: "डिलीट",
        save: "सेव करें",
        cancel: "कैंसल"
      },
      ads: {
        title: "Ad टाइटल",
        image: "इमेज URL",
        placement: "जगह",
        startDate: "शुरू होने की तारीख",
        endDate: "खत्म होने की तारीख",
        status: "स्टेटस",
        active: "एक्टिव",
        inactive: "इनएक्टिव",
        clicks: "क्लिक्स",
        impressions: "Impresions"
      },
      stats: {
        ridesServed: "राइड्स पूरी की",
        happyCustomers: "खुश कस्टमर्स",
        onTimePickup: "समय पर पिकअप",
        appDownloads: "ऐप डाउनलोड्स"
      },
      offers: {
        viewAll: "सारे ऑफर्स देखें",
        activeOffers: "एक्टिव ऑफर्स",
        chooseOffer: "ऑफर्स चुनें और अगली राइड पर पैसे बचाएं",
        validUntil: "कब तक मान्य",
        copyCode: "कोड कॉपी करें",
        codeCopied: "कोड कॉपी हो गया!"
      },
      common: {
        loading: "लोड हो रहा है...",
        error: "Error",
        success: "Success",
        calculating: "हिसाब हो रहा है...",
        missingInfo: "जानकारी अधूरी है",
        enterBothLocations: "पिकअप और ड्रॉप दोनों लोकेशन डालें।",
        priceCalculated: "किराया आ गया!",
        scrollForOptions: "गाड़ी चुनने के लिए नीचे देखें।",
        searchFare: "किराया देखें",
        chooseVehicle: "गाड़ी चुनें",
        home: "होम",
        distance: "दूरी",
        duration: "समय",
        startingPrice: "शुरुआती किराया",
        bookNow: "बुक नाऊ",
        call: "कॉल करें",
        chooseVehicleFor: "के लिए गाड़ी चुनें",
        loadingVehicles: "गाड़ियां लोड हो रही हैं...",
        failedToLoad: "गाड़ियां लोड नहीं हो पाईं",
        reload: "रीलोड",
        oneWay: "वन वे (One Way)",
        roundTrip: "राउंड ट्रिप (Round Trip)",
        selectTripType: "ट्रिप टाइप चुनें",
        features: "खासियत",
        verifiedDrivers: "वेरीफाइड ड्राइवर",
        safeJourney: "सेफ सफर",
        instantBooking: "तुरंत बुकिंग",
        whyChooseUs: "हमें क्यों चुनें",
        affordableRates: "किफायती रेट्स",
        reliableService: "भरोसेमंद सर्विस",
        available24x7: "24/7 उपलब्ध",
        customerSupport: "कस्टमर सपोर्ट",
        transparentPricing: "साफ-सुथरा किराया",
        noHiddenCharges: "कोई हिडेन चार्ज नहीं, जो दिखे वही दें",
        bookAnytime: "कभी भी, कहीं भी बुक करें",
        instantConfirmation: "इंस्टेंट कन्फर्मेशन",
        getWhatsAppConfirmation: "WhatsApp पर कन्फर्मेशन पाएं",
        fromPrice: "शुरुआत ₹9/km से"
      },
      cityToCity: {
        cabFrom: "Cab from",
        to: "to",
        bookAffordable: "सस्ती आउटस्टेशन कैब बुक करें",
        startingFrom: "शुरुआत",
        perKm: "प्रति km",
        chooseVehicle: "गाड़ी चुनें",
        tripType: "ट्रिप टाइप",
        oneWayTrip: "One Way ट्रिप",
        roundTrip: "Round Trip",
        features: "सुविधाएं",
        verifiedDrivers: "वेरीफाइड ड्राइवर",
        safeJourney: "सेफ सफर",
        instantBooking: "तुरंत बुकिंग",
        whyChooseUs: "हमें क्यों चुनें",
        affordableRates: "किफायती रेट्स",
        reliableService: "भरोसेमंद सर्विस",
        available24x7: "24/7 उपलब्ध",
        customerSupport: "कस्टमर सपोर्ट"
      },
      services: {
        airportTransfer: "एयरपोर्ट ट्रांसफर",
        outstationTrips: "आउटस्टेशन ट्रिप्स",
        hourlyRentals: "घंटे के हिसाब से",
        corporateTravel: "कॉर्पोरेट ट्रेवल"
      },
      popularRoutes: {
        title: "पॉपुलर कैब रूट्स",
        description: "बिहार, यूपी, बंगाल और झारखंड के पॉपुलर रूट्स देखें। वेरीफाइड ड्राइवर के साथ सस्ती कैब बुक करें।",
        from: "से",
        to: "तक",
        startingFrom: "शुरुआत",
        viewDetails: "डिटेल्स देखें",
        cabFrom: "Cab from",
        viewAllVehicles: "सारी गाड़ियां देखें",
        verifiedDrivers: "वेरीफाइड ड्राइवर",
        fromPrice: "शुरुआत"
      },
      receipt: {
        title: "बुकिंग रसीद",
        rideInvoice: "राइड इनवॉइस",
        subtitle: "आपकी ट्रिप कन्फर्मेशन",
        bookingId: "बुकिंग ID",
        bookingDate: "बुकिंग तारीख",
        status: {
          label: "स्टेटस",
          pending: "पेंडिंग",
          confirmed: "कन्फर्म",
          completed: "पूरी हुई",
          cancelled: "रद्द"
        },
        userDetails: "कस्टमर डिटेल्स",
        customerDetails: "कस्टमर डिटेल्स",
        name: "नाम",
        phone: "फोन",
        email: "ईमेल",
        tripDetails: "ट्रिप डिटेल्स",
        pickupLocation: "पिकअप लोकेशन",
        destinationLocation: "ड्रॉप लोकेशन",
        pickupDate: "पिकअप तारीख",
        pickupTime: "पिकअप टाइम",
        tripType: "ट्रिप टाइप",
        serviceDetails: "सर्विस डिटेल्स",
        vehicleType: "गाड़ी का टाइप",
        distance: "दूरी",
        passengers: "सवारियां",
        persons: "लोग",
        luggage: "सामान",
        bags: "बैग",
        driverDetails: "ड्राइवर डिटेल्स",
        driverName: "ड्राइवर का नाम",
        driverPhone: "ड्राइवर का फोन",
        vehicleNumber: "गाड़ी नंबर",
        vehicleModel: "गाड़ी मॉडल",
        pricingBreakdown: "किराया डीटेल्स",
        ratePerKm: "रेट प्रति km",
        success: {
          title: "बुकिंग कन्फर्म!",
          message: "आपकी बुकिंग पक्की हो गई है।",
          bookAnother: "दूसरी राइड बुक करें"
        },
        totalFare: "कुल किराया",
        advancePayment: "एडवांस पेमेंट",
        remainingAmount: "बची हुई राशि",
        paymentStatus: "भुगतान स्थिति",
        thankYou: "बुकिंग के लिए धन्यवाद!",
        downloadPDF: "PDF डाउनलोड करें",
        print: "प्रिंट",
        generating: "PDF बन रहा है...",
        footer: {
          thankYou: "बुकिंग के लिए धन्यवाद!",
          contact: "किसी भी सवाल के लिए संपर्क करें।",
          support: "सपोर्ट"
        },
        errors: {
          pdfGenerationFailed: "PDF नहीं बन पाया। फिर से कोशिश करें।",
          notFound: "बुकिंग नहीं मिली",
          tryAgain: "फिर से कोशिश करें या सपोर्ट से बात करें।"
        }
      },
      about: {
        title: "About CabAtDoor",
        subtitle: "आपकी भरोसेमंद और आरामदायक टैक्सी सर्विस पार्टनर।",
        features: {
          professionalDrivers: "Professional ड्राइवर्स",
          professionalDriversDesc: "Experienced और verified ड्राइवर्स आपकी सेफ्टी के लिए",
          safeSecure: "Safe & Secure",
          safeSecureDesc: "GPS ट्रैकिंग और 24/7 कस्टमर सपोर्ट",
          onTime: "On-Time सर्विस",
          onTimeDesc: "समय पर पिकअप और भरोसेमंद सर्विस",
          bestRates: "Best रेट्स",
          bestRatesDesc: "Competitive प्राइसिंग, कोई एक्स्ट्रा चार्ज नहीं"
        },
        fleet: "हमारा फ्लीट (Our Fleet)",
        story: {
          title: "हमारी कहानी (Our Story)",
          p1: "शहर में ट्रेवल को आसान बनाने के लिए शुरू हुआ CabAtDoor हमेशा से एक्सीलेंस के लिए जाना जाता है।",
          p2: "हमारी गाड़ियों का फ्लीट एकदम मेंटेंड है और ड्राइवर्स प्रोफेशनल हैं जो आपको टाइम पर पहुंचाते हैं।",
          p3: "हजारों खुश कस्टमर्स के साथ जुड़ें जो डेली कम्यूट और एयरपोर्ट ट्रान्सफर के लिए हम पर भरोसा करते हैं।"
        }
      },
      contactPage: {
        title: "Get In Touch",
        subtitle: "कोई सवाल है? हम आपकी मदद के लिए यहां हैं। कभी भी संपर्क करें!",
        info: {
          phone: "फोन",
          email: "ईमेल",
          address: "पता",
          hours: "टाइमिंग"
        },
        form: {
          title: "हमें मैसेज भेजें",
          fillBelow: "नीचे फॉर्म भरें, हम 24 घंटे में रिप्लाई करेंगे",
          fullName: "पूरा नाम",
          email: "ईमेल",
          phone: "मोबाइल नंबर",
          subject: "विषय (Subject)",
          message: "मैसेज",
          tip: "Tip: मैसेज मिलने पर आपको कन्फर्मेशन ईमेल आएगा।",
          sending: "भेज रहे हैं...",
          send: "मैसेज भेजें",
          immediateAssistance: "तुरंत मदद चाहिए?",
          callNow: "अभी कॉल करें"
        }
      },
      search: {
        findRide: "अपनी परफेक्ट राइड खोजें",
        enterPickup: "पिकअप लोकेशन डालें",
        enterDestination: "ड्रॉप लोकेशन डालें",
        passengers: "सवारियां",
        luggage: "सामान",
        searchCabs: "कैब सर्च करें",
        searching: "सर्च हो रहा है...",
        availableVehicles: "उपलब्ध गाड़ियां"
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About Us",
        blog: "Blog",
        contact: "Contact Us",
        car: "Cabs",
        admin: "Admin",
        signIn: "Sign In",
        signOut: "Sign Out"
      },
      hero: {
        title: "Book a Cab, Anywhere, Anytime",
        title_part1: "Book Outstation Cab from ₹9/Km",
        title_part2: "Bihar, UP, Bengal & Jharkhand",
        subtitle: "Reliable outstation cab booking 24x7. Swift Dzire ₹10/km | Sedan ₹11/km | SUV ₹14/km. Instant WhatsApp booking.",
        cta: "Book Now",
        badge: "Book Your Ride in 60 Seconds",
        bookNow: "Book Now",
        viewPricing: "View Pricing",
        scrollExplore: "Scroll to explore"
      },
      booking: {
        title: "Book Your Ride",
        name: "Your Name",
        phone: "Phone Number",
        phoneNumber: "Phone Number",
        phonePlaceholder: "Enter your phone number",
        phoneRequired: "Please enter your phone number",
        phoneInvalid: "Please enter a valid 10-digit phone number",
        pickup: "Pickup Location",
        destination: "Destination",
        datetime: "Pickup Date & Time",
        vehicle: "Vehicle Type",
        selectVehicle: "Select Vehicle",
        calculate: "Calculate Price",
        book: "Book Now",
        distance: "Distance",
        price: "Price",
        tripType: "Trip Type",
        oneWay: "One Way",
        roundTrip: "Round Trip",
        roundTripBenefits: "Round Trip Benefits",
        roundTripDiscount: "15% discount on return journey",
        sameDriver: "Same driver guaranteed",
        flexibleReturn: "Flexible return scheduling",
        prioritySupport: "Priority customer support",
        save15Percent: "Save 15%",
        roundTripFareBreakdown: "Round Trip Fare Breakdown",
        minKmApplied: "Min 260 km applied",
        distanceCharge: "Distance Charge",
        driverAllowance: "Driver Allowance",
        totalFare: "Total Fare",
        includes: "Includes",
        bothWaysCovered: "Both ways covered",
        driverBataIncluded: "Driver bata included",
        sameDriverGuaranteed: "Same driver guaranteed"
      },
      vehicles: {
        title: "Our Fleet",
        subtitle: "Choose the perfect vehicle for your needs",
        capacity: "Capacity",
        people: "People",
        perKm: "per km",
        upTo: "Up to",
        persons: "persons",
        distance: "Distance",
        duration: "Duration",
        extraDistance: "Extra distance (beyond included distance)",
        excludes: "Excludes",
        exclusionsList: "Toll, parking, state taxes"
      },
      testimonials: {
        title: "What Our Customers Say"
      },
      footer: {
        description: "Your trusted cab service partner. We provide safe and comfortable rides 24/7.",
        quickLinks: "Quick Links",
        contact: "Contact Us",
        followUs: "Follow Us",
        rights: "All rights reserved.",
        services: "Services"
      },
      theme: {
        light: "Light",
        dark: "Dark"
      },
      admin: {
        dashboard: "Admin Dashboard",
        vehicles: "Vehicles",
        offers: "Offers",
        advertisements: "Advertisements",
        manage: "Manage",
        add: "Add",
        edit: "Edit",
        delete: "Delete",
        save: "Save",
        cancel: "Cancel"
      },
      ads: {
        title: "Ad Title",
        image: "Image URL",
        placement: "Placement Area",
        startDate: "Start Date",
        endDate: "End Date",
        status: "Status",
        active: "Active",
        inactive: "Inactive",
        clicks: "Clicks",
        impressions: "Impressions"
      },
      stats: {
        ridesServed: "Rides Served",
        happyCustomers: "Happy Customers",
        onTimePickup: "On Time Pickup",
        appDownloads: "App Downloads"
      },
      offers: {
        viewAll: "View All Offers",
        activeOffers: "Active Offers",
        chooseOffer: "Choose from our available offers and save on your next ride",
        validUntil: "Valid until",
        copyCode: "Copy Code",
        codeCopied: "Promo code copied to clipboard!"
      },
      common: {
        loading: "Loading...",
        error: "Error",
        success: "Success",
        calculating: "Calculating...",
        missingInfo: "Missing Information",
        enterBothLocations: "Please enter both pickup and destination locations.",
        priceCalculated: "Price Calculated!",
        scrollForOptions: "Scroll down to see vehicle options.",
        searchFare: "Search Estimated Fare",
        chooseVehicle: "Choose Your Vehicle",
        home: "Home",
        distance: "Distance",
        duration: "Duration",
        startingPrice: "Starting Price",
        bookNow: "Book Now",
        call: "Call",
        chooseVehicleFor: "Choose Your Vehicle for",
        loadingVehicles: "Loading available vehicles...",
        failedToLoad: "Failed to load vehicles",
        reload: "Reload",
        oneWay: "One Way",
        roundTrip: "Round Trip",
        selectTripType: "Select Trip Type",
        features: "Features",
        verifiedDrivers: "Verified Drivers",
        safeJourney: "Safe Journey",
        instantBooking: "Instant Booking",
        whyChooseUs: "Why Choose Us",
        affordableRates: "Affordable Rates",
        reliableService: "Reliable Service",
        available24x7: "Available 24/7",
        customerSupport: "Customer Support",
        transparentPricing: "Transparent Pricing",
        noHiddenCharges: "No hidden charges, pay what you see",
        bookAnytime: "Book anytime, anywhere",
        instantConfirmation: "Instant Confirmation",
        getWhatsAppConfirmation: "Get confirmation via WhatsApp",
        fromPrice: "From ₹9/km"
      },
      cityToCity: {
        cabFrom: "Cab from",
        to: "to",
        bookAffordable: "Book affordable outstation cabs",
        startingFrom: "starting from",
        perKm: "per km",
        chooseVehicle: "Choose Your Vehicle",
        tripType: "Trip Type",
        oneWayTrip: "One Way Trip",
        roundTrip: "Round Trip",
        features: "Features",
        verifiedDrivers: "Verified Drivers",
        safeJourney: "Safe Journey",
        instantBooking: "Instant Booking",
        whyChooseUs: "Why Choose Us",
        affordableRates: "Affordable Rates",
        reliableService: "Reliable Service",
        available24x7: "Available 24/7",
        customerSupport: "Customer Support"
      },
      services: {
        airportTransfer: "Airport Transfer",
        outstationTrips: "Outstation Trips",
        hourlyRentals: "Hourly Rentals",
        corporateTravel: "Corporate Travel"
      },
      popularRoutes: {
        title: "Popular Cab Routes",
        description: "Discover the most popular cab routes in Bihar, UP, West Bengal, and Jharkhand. Book affordable outstation cabs with verified drivers.",
        from: "From",
        to: "To",
        startingFrom: "Starting from",
        viewDetails: "View Details",
        cabFrom: "Cab from",
        viewAllVehicles: "View all vehicle types",
        verifiedDrivers: "Verified drivers",
        fromPrice: "From"
      },
      receipt: {
        title: "Booking Receipt",
        rideInvoice: "Ride Invoice",
        subtitle: "Your trip confirmation",
        bookingId: "Booking ID",
        bookingDate: "Booking Date",
        status: {
          label: "Status",
          pending: "Pending",
          confirmed: "Confirmed",
          completed: "Completed",
          cancelled: "Cancelled"
        },
        userDetails: "User Details",
        customerDetails: "Customer Details",
        name: "Name",
        phone: "Phone",
        email: "Email",
        tripDetails: "Trip Details",
        pickupLocation: "Pickup Location",
        destinationLocation: "Destination Location",
        pickupDate: "Pickup Date",
        pickupTime: "Pickup Time",
        tripType: "Trip Type",
        serviceDetails: "Service Details",
        vehicleType: "Vehicle Type",
        distance: "Distance",
        passengers: "Passengers",
        persons: "person(s)",
        luggage: "Luggage",
        bags: "bag(s)",
        driverDetails: "Driver Details",
        driverName: "Driver Name",
        driverPhone: "Driver Phone",
        vehicleNumber: "Vehicle Number",
        vehicleModel: "Vehicle Model",
        pricingBreakdown: "Pricing Breakdown",
        ratePerKm: "Rate per km",
        success: {
          title: "Booking Confirmed!",
          message: "Your booking has been confirmed successfully.",
          bookAnother: "Book Another Ride"
        },
        totalFare: "Total Fare",
        advancePayment: "Advance Payment",
        remainingAmount: "Remaining Amount",
        paymentStatus: "Payment Status",
        thankYou: "Thank you for your booking!",
        downloadPDF: "Download PDF",
        print: "Print",
        generating: "Generating PDF...",
        footer: {
          thankYou: "Thank you for your booking!",
          contact: "For any queries, please contact us.",
          support: "Support"
        },
        errors: {
          pdfGenerationFailed: "Failed to generate PDF. Please try again.",
          notFound: "Booking Not Found",
          tryAgain: "Please try again or contact support."
        }
      },
      about: {
        title: "About CabAtDoor",
        subtitle: "Your trusted partner for reliable and comfortable taxi services.",
        features: {
          professionalDrivers: "Professional Drivers",
          professionalDriversDesc: "Experienced and verified drivers for your safety",
          safeSecure: "Safe & Secure",
          safeSecureDesc: "GPS tracking and 24/7 customer support",
          onTime: "On-Time Service",
          onTimeDesc: "Punctual pickups and reliable service",
          bestRates: "Best Rates",
          bestRatesDesc: "Competitive pricing with no hidden charges"
        },
        fleet: "Our Fleet",
        story: {
          title: "Our Story",
          p1: "Founded with a vision to revolutionize urban transportation, CabAtDoor has been serving customers with dedication and excellence since our inception.",
          p2: "Our fleet of well-maintained vehicles and team of professional drivers ensure that you reach your destination on time, every time.",
          p3: "Join thousands of satisfied customers who trust CabAtDoor for their daily commute, airport transfers, and special occasions."
        }
      },
      contactPage: {
        title: "Get In Touch",
        subtitle: "Have questions or need assistance? We're here to help. Reach out to us anytime!",
        info: {
          phone: "Phone",
          email: "Email",
          address: "Address",
          hours: "Hours"
        },
        form: {
          title: "Send Us a Message",
          fillBelow: "Fill out the form below and we'll respond within 24 hours",
          fullName: "Full Name",
          email: "Email",
          phone: "Phone Number",
          subject: "Subject",
          message: "Message",
          tip: "Tip: You'll receive a confirmation email once we receive your message.",
          sending: "Sending Message...",
          send: "Send Message",
          immediateAssistance: "Need immediate assistance?",
          callNow: "Call Now"
        }
      },
      search: {
        findRide: "Find Your Perfect Ride",
        enterPickup: "Enter pickup location",
        enterDestination: "Enter destination",
        passengers: "Passengers",
        luggage: "Luggage",
        searchCabs: "Search Cabs",
        searching: "Searching...",
        availableVehicles: "Available Vehicles"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    lng: 'en', // Default language is English
    supportedLngs: ['hi', 'en'],
    detection: {
      // Order of detection methods
      order: ['localStorage', 'navigator', 'htmlTag'],
      // Cache user language preference
      caches: ['localStorage'],
      // Default to Hindi if no language detected
      lookupLocalStorage: 'i18nextLng',
    },
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;

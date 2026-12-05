window.GALLERY_DATA = {
  "capturedAt": "2026-12-05",
  "prototypeUrl": "https://da-portal-prototype-eran.jeward-3539.chatgpt.site/",
  "screens": [
    {
      "id": "home",
      "title": "Homepage: bring services to the opening screen",
      "group": "Getting started",
      "route": "/",
      "old": "https://www.da.gov.ph/",
      "description": "The original homepage leads with “The Secretary in Action” and news panels. The redesign places programs, forms, publications and regional offices in a shortcut row below the opening banner.",
      "finding": "Image-only notices and unnamed search controls; retain strong page identification.",
      "wcag": "1.1.1 · 2.4.6 · 4.1.2",
      "captures": {
        "desktop": {
          "before": "captures/original/home-desktop.png",
          "after": "captures/redesigned/home-desktop.png"
        }
      }
    },
    {
      "id": "notice",
      "title": "Public notice: replace the image-only message",
      "group": "Interaction states",
      "route": "/",
      "state": "notice",
      "old": "https://www.da.gov.ph/",
      "description": "The study found no equivalent text for the original image notice. The prototype demonstrates selectable HTML text, a visible heading, a named Close button and Escape-key dismissal. The notices contain different messages.",
      "finding": "The study found an image-only notice with no text alternative and an unnamed dialog. The prototype uses its own academic notice to demonstrate the accessible pattern.",
      "wcag": "1.1.1 · 1.4.5 · 4.1.2",
      "captures": {
        "desktop": {
          "before": "captures/original/notice-desktop.png",
          "after": "captures/redesigned/notice-desktop.png"
        }
      }
    },
    {
      "id": "agribusiness",
      "title": "Agribusiness: keep AMAS contacts beside the guidance",
      "group": "Services",
      "route": "/services/agribusiness",
      "old": "https://www.da.gov.ph/services/agribusiness-and-marketing-assistance/",
      "description": "The original page places four assistance descriptions above its contact block. The redesign separates Market Information and the other assistance types with headings, and places the AMAS email and phone details in a responsible-office panel.",
      "finding": "Study task T1: find the service and identify one type of assistance.",
      "wcag": "1.3.1 · 2.4.6",
      "captures": {
        "desktop": {
          "before": "captures/original/agribusiness-desktop.png",
          "after": "captures/redesigned/agribusiness-desktop.png"
        }
      }
    },
    {
      "id": "publications",
      "title": "Publications: identify the PDF before opening it",
      "group": "Resources",
      "route": "/resources",
      "old": "https://www.da.gov.ph/media-resources/publications/",
      "description": "The sampled climate-resilience link originally opened a PDF without naming the format in its link text. The redesign adds PDF labels, a format filter and keyword search; the lowland guide also displays its verified 7.50 MB size.",
      "finding": "Item 22: file identification before activation was lowest-rated at 4.56/5.",
      "wcag": "2.4.4 · 3.2.4",
      "captures": {
        "desktop": {
          "before": "captures/original/publications-desktop.png",
          "after": "captures/redesigned/publications-desktop.png"
        }
      }
    },
    {
      "id": "forms",
      "title": "Downloads: isolate the RSBSA enrollment documents",
      "group": "Resources",
      "route": "/resources?tab=forms",
      "old": "https://www.da.gov.ph/downloadable-forms/",
      "description": "The original table mixes RSBSA enrollment documents with personnel and training forms. The redesign lets visitors search “RSBSA” and filter by file format, with the responsible office and verified file size beside each result.",
      "finding": "Reduce wrong-file selection and distinguish editions before opening.",
      "wcag": "2.4.4 · 3.2.4",
      "captures": {
        "desktop": {
          "before": "captures/original/forms-desktop.png",
          "after": "captures/redesigned/forms-desktop.png"
        }
      }
    },
    {
      "id": "search",
      "title": "Search: keep “climate” beside the result list",
      "group": "Getting started",
      "route": "/search?q=climate",
      "old": "https://www.da.gov.ph/?s=climate",
      "description": "The study found an unnamed search submit button. The prototype names it “Search website” and keeps the query in the results-page input, with a result count and descriptions that distinguish publications from services.",
      "finding": "Named search control and useful feedback for keyboard and assistive-technology users.",
      "wcag": "4.1.2 · 4.1.3",
      "captures": {
        "desktop": {
          "before": "captures/original/search-desktop.png",
          "after": "captures/redesigned/search-desktop.png"
        }
      }
    },
    {
      "id": "offices",
      "title": "Offices: filter the DA network by office type",
      "group": "Public information",
      "route": "/offices",
      "old": "https://www.da.gov.ph/about-us/directory-of-officials/",
      "baselineNote": "The original officials directory is compared with the redesigned office-and-agency finder. They serve related directory tasks and contain different record types.",
      "description": "The original officials directory lists people and office assignments. The redesign introduces a separate finder for 42 regional offices, bureaus, agencies and corporations, with keyword and office-type filters. The two screens contain different directory records.",
      "finding": "Improve recognition of office destinations and routes to regional assistance.",
      "wcag": "2.4.4 · 3.2.3",
      "captures": {
        "desktop": {
          "before": "captures/original/offices-desktop.png",
          "after": "captures/redesigned/offices-desktop.png"
        }
      }
    },
    {
      "id": "contact",
      "title": "Contact: separate document inquiries from invitations",
      "group": "Getting started",
      "route": "/contact",
      "old": "https://www.da.gov.ph/contact-us/",
      "description": "The redesign distinguishes the general/technical-document email from the invitations-and-appointments email before the form. It also corrects the given-name and family-name autocomplete tokens identified in the study and labels the inquiry form as a demonstration.",
      "finding": "Study task T3; correct the name-field autocomplete values and provide clear form guidance.",
      "wcag": "1.3.5 · 3.3.1 · 3.3.2",
      "captures": {
        "desktop": {
          "before": "captures/original/contact-desktop.png",
          "after": "captures/redesigned/contact-desktop.png"
        }
      }
    }
  ]
};

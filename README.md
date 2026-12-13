# \# SwasthLink – Integrated Healthcare Platform

#

# SwasthLink is an integrated digital healthcare platform connecting patients, doctors, and pharmacists through a unified system.

#

# The platform provides patient health assistance, appointment management, and online consultations through four integrated portals.

#

# \## 1. Project Overview

#

# SwasthLink aims to simplify healthcare access and improve communication between patients, doctors, and pharmacists.

#

# \### Objectives

# \- Provide a centralized digital healthcare platform.

# \- Offer AI-powered symptom assistance.

# \- Recommend suitable medical specialties.

# \- Simplify appointment booking and management.

# \- Enable online patient-doctor consultations.

# \- Support multilingual healthcare interactions.

#

# \## 2. Integrated Portals

#

# \### 1. Login Portal

# \- Centralized login interface.

# \- Navigation to the appropriate portal.

# \- Access points for patients, doctors, and pharmacists.

#

# \### 2. Patient Portal

# \- Patient login and registration.

# \- AI-powered symptom checker.

# \- Symptom analysis and health guidance.

# \- Medical specialty recommendations.

# \- Appointment booking and tracking.

# \- Online video consultations.

# \- Multilingual assistance.

#

# \### 3. Doctor Portal

# \- Doctor login and dashboard.

# \- View appointment requests.

# \- Accept or reject appointments.

# \- Update appointment status.

# \- Join video consultations.

#

# \### 4. Pharmacist Portal

# \- Dedicated pharmacist interface.

# \- Pharmacy-related healthcare services.

#

# \## 3. AI-Powered Symptom Checker

#

# The patient portal includes an AI-powered symptom assistant.

#

# \### Workflow

# 1\. Patient enters their symptoms.

# 2\. Patient provides additional symptom information.

# 3\. The application sends the request to a Supabase Edge Function.

# 4\. The Edge Function communicates with the Groq AI API.

# 5\. AI generates patient-friendly health guidance.

# 6\. The system provides suggested medical specialties and urgency information.

#

# \### Features

# \- AI-generated symptom guidance.

# \- Suggested medical specialties.

# \- Urgency classification.

# \- English, Telugu, Hindi, and Punjabi support.

# \- Voice input and text-to-speech support.

#

# \*\*Note:\*\* AI-generated information is for informational assistance and does not replace professional medical diagnosis or emergency care.

#

# \## 4. Appointment Management

#

# \### Patient Workflow

# \- View doctor options.

# \- Submit appointment requests.

# \- Track appointment status.

#

# \### Doctor Workflow

# \- View appointment requests.

# \- Accept or reject appointments.

# \- Update appointment status.

# \- Join consultations for accepted appointments.

#

# Appointment information is managed using Supabase.

#

# \## 5. Video Consultation

#

# SwasthLink integrates Jitsi Meet for online patient-doctor consultations.

#

# Features:

# \- Shared consultation rooms.

# \- Audio and video interaction.

# \- Appointment-based consultation navigation.

# \- Access to consultations after appointment acceptance.

#

# The current implementation uses the public Jitsi Meet service.

#

# \## 6. Technology Stack

#

# | Category | Technologies |

# |---|---|

# | Frontend | React, TypeScript |

# | Build Tool | Vite |

# | Styling | Tailwind CSS |

# | UI Components | shadcn/ui |

# | Icons | Lucide React |

# | Backend Services | Supabase |

# | Database | Supabase |

# | Serverless Functions | Supabase Edge Functions |

# | AI Integration | Groq API |

# | Video Consultation | Jitsi Meet |

# | Deployment | Vercel |

# | Version Control | Git, GitHub |

# | IDE | Qoder |

#

# \## 7. Project Architecture

#

# ```text

# SwasthLink/

# ├── login/

# │   └── swasth-link-hub-main/

# ├── patient/

# │   └── integration-user-main/

# │       └── Patient/

# │           └── heal-buddy-dash-65-main/

# ├── doctor/

# │   └── doctor-main/

# ├── pharmacist/

# │   └── pharmacist-main/

# ├── supabase/

# │   └── functions/

# │       ├── symptom-assistant/

# │       └── doctor-appointments/

# ├── build-all.mjs

# ├── vercel.json

# ├── .gitignore

# └── README.md

# ```

#

# \### Application Routes

#

# | Portal | Route |

# |---|---|

# | Login | `/` |

# | Patient | `/patient/` |

# | Doctor | `/doctor/` |

# | Pharmacist | `/pharmacist/` |

#

# \## 8. Installation and Setup

#

# \### Prerequisites

# \- Node.js

# \- npm

# \- Git

# \- Supabase account

# \- Groq API key

#

# \### Step 1: Clone the Repository

#

# ```bash

# git clone https://github.com/teamnabha/frontendwithoutsign.git

# ```

#

# \### Step 2: Navigate to the Project

#

# ```bash

# cd frontendwithoutsign

# ```

#

# \### Step 3: Install Dependencies

#

# ```bash

# npm install --prefix login/swasth-link-hub-main

# npm install --prefix patient/integration-user-main/Patient/heal-buddy-dash-65-main

# npm install --prefix doctor/doctor-main

# npm install --prefix pharmacist/pharmacist-main

# ```

#

# \### Step 4: Configure Supabase

#

# Create a `.env.local` file inside:

#

# `patient/integration-user-main/Patient/heal-buddy-dash-65-main/`

#

# Add the following configuration:

#

# ```env

# VITE\_SUPABASE\_URL=your\_supabase\_project\_url

# VITE\_SUPABASE\_PUBLISHABLE\_KEY=your\_supabase\_publishable\_key

# ```

#

# Configure the required Groq API secret in Supabase Edge Function secrets.

#

# Never commit API secrets or service role keys to GitHub.

#

# \## 9. Running the Application

#

# Example – Patient Portal:

#

# ```bash

# npm run dev --prefix patient/integration-user-main/Patient/heal-buddy-dash-65-main

# ```

#

# Example – Doctor Portal:

#

# ```bash

# npm run dev --prefix doctor/doctor-main

# ```

#

# Use the corresponding application directory to run the other portals.

#

# \## 10. Build and Deployment

#

# The four frontend applications are combined into one deployment using the root build script.

#

# Run from the repository root:

#

# ```bash

# node build-all.mjs

# ```

#

# The combined output structure is:

#

# ```text

# dist/

# ├── index.html

# ├── patient/

# │   └── index.html

# ├── doctor/

# │   └── index.html

# └── pharmacist/

# &#x20;   └── index.html

# ```

#

# The project is configured for deployment using Vercel.

#

# Production URL:

#

# https://swasthlink-integrated.vercel.app

#

# \## 11. Security Considerations

#

# \- Keep environment variables outside version control.

# \- Never expose Supabase service role keys in frontend code.

# \- Configure appropriate Supabase Row Level Security policies.

# \- Validate appointment requests on the backend.

# \- Secure doctor authentication before production deployment.

# \- Use appropriate authentication and protection for video consultations.

#

# \## 12. Future Enhancements

#

# \- AI-integrated doctor appointment booking.

# \- Real-time doctor availability.

# \- Dynamic appointment slot selection.

# \- Secure patient-doctor communication.

# \- Improved multilingual AI conversations.

# \- Advanced pharmacy management.

# \- Enhanced authentication and authorization.

#

# \## 13. Disclaimer

#

# SwasthLink is a healthcare technology platform developed to support digital healthcare interactions. AI-generated responses are informational only and should not be considered a substitute for professional medical advice, diagnosis, or treatment.

#

# For medical emergencies, seek immediate professional medical assistance.

#

# \---

#

# \*\*SwasthLink – Making Healthcare More Accessible Through Technology.\*\*

#

# Repository: https://github.com/teamnabha/frontendwithoutsign

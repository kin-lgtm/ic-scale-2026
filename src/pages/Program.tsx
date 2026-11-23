//import amilaImage from '../assets/amila.jpg';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ExternalLink from '../components/ExternalLink';

export default function Program() {
  const section1 = useScrollAnimation();
  const section2 = useScrollAnimation();

  const day1Schedule = [
    { time: '8:00–9:00 a.m.', event: 'Registration' },
    { time: '9:00–10:30 a.m.', event: 'Opening Ceremony and Keynote Address – Prof. Jayakrishna Kandasamy' },
    { time: '10:30–11:00 a.m.', event: 'Tea Break and Networking' },
    { time: '11:00 a.m.–12:30 p.m.', event: 'Technical Session I – Full Paper Presentations' },
    { time: '12:30–1:30 p.m.', event: 'Lunch Break' },
    { time: '1:30–3:00 p.m.', event: 'Technical Session II – Full Paper Presentations' },
    { time: '3:00–3:30 p.m.', event: 'Tea Break' },
    { time: '3:30–5:00 p.m.', event: 'Technical Session III – Extended Abstract Presentations' }
  ];

  const day2Schedule = [
    { time: '8:30–9:30 a.m.', event: 'Keynote Address – Emeritus Prof. Amal S. Kumarage' },
    { time: '9:30–10:00 a.m.', event: 'Tea Break and Networking' },
    { time: '10:00–11:00 a.m.', event: 'Panel Discussion' },
    { time: '11:00 a.m.–12:30 p.m.', event: 'Technical Session IV – Extended Abstract Presentations' },
    { time: '12:30– 2:30 p.m.', event: 'Lunch Break and Networking Time' },
    { time: '6:30 p.m. onwards', event: 'Closing Ceremony and Gala Dinner' }
  ];

  interface Manuscript {
    id: string;
    title: string;
    presenter: string;
  }

  interface TechSession {
    title: string;
    manuscripts: Manuscript[];
  }

  interface ProgrammeBlock {
    dayLabel: string;
    timeLabel: string;
    sessions: TechSession[];
  }

  const gridColsClass: Record<number, string> = {
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };

  const fullPaperProgramme: ProgrammeBlock[] = [
    {
      dayLabel: 'Thursday, 26 November 2026',
      timeLabel: '11:00 a.m.–12:30 p.m.  |  Technical Sessions 1–3',
      sessions: [
        {
          title: 'Technical Session 1',
          manuscripts: [
            { id: '149', title: 'Productivity-Risk Trade-off in Major Indian Ports: An Empirical Comparative Analysis', presenter: 'Kallakuri Nitya Srikari' },
            { id: '153', title: 'AI-Based Decision Support Framework for Predicting Air Cargo Shipment Delays', presenter: 'Mathavi M' },
            { id: '261', title: 'Techno-Economic Assessment of Decoupled Hydrogen Logistics Using Nanoconfined MgH₂', presenter: 'Krish Sharawat' },
            { id: '195', title: 'Grey Systems Theory for Sustainable Timber Resource Planning under Environmental Uncertainty', presenter: 'Adam Górny' },
            { id: '198', title: 'Data quality in the CMMS system as a condition for improving maintenance efficiency in the food industry - a case study', presenter: 'Mariusz Piechowski' }
          ]
        },
        {
          title: 'Technical Session 2',
          manuscripts: [
            { id: '151', title: 'Circular Procurement for Supply Chains Resilience: A Literature Review', presenter: 'Kartika Nur Alfina' },
            { id: '175', title: 'Assessing Long-Term Water Availability and Infrastructure Resilience under Population Growth and Hydrological Variability: A Case Study of Duriangkang Reservoir, Batam, Indonesia', presenter: 'Ade Jaya Saputra' },
            { id: '180', title: 'A Group Technology Framework for Circular Fashion Concept Development Process: Moving from Linear to Circular Value Chains', presenter: 'Kaumadha G. S Wickramarachchi' },
            { id: '199', title: 'Feasibility-First Coordination of Medical Supply Deliveries and Emergency Healthcare Teams: A Two-Layer STTS Framework', presenter: 'Malgorzata Jasiulewicz-Kaczmarek' },
            { id: '200', title: 'From ESG Assessment to Sustainable Procurement: A Longitudinal Case Study of a Medium-Sized Printing Manufacturer', presenter: 'Malgorzata Jasiulewicz-Kaczmarek' }
          ]
        },
        {
          title: 'Technical Session 3',
          manuscripts: [
            { id: '159', title: 'Bridging the Forecast-to-Order Gap: A Behavioral Operations Approach to Decision-Making in Manufacturing Supply Chains', presenter: 'Achala Hasini Perera' },
            { id: '201', title: 'Production Efficiency Drivers in a Wood-Processing SME: An Employee-Centred Analysis', presenter: 'Katarzyna Antosz' },
            { id: '262', title: 'Optimizing the supply quantity of medicines in war-torn environments using fuzzy logic and risk factor identification', presenter: 'Upanshu Jha' },
            { id: '152', title: 'European Green Deal ESG Regulatory Landscape: Non-EU Agri-Food Exporters', presenter: 'Dinusha Suharshani' },
            { id: '194', title: 'Operational Disruptions Faced by Ready-to-Eat Food Delivery Riders during Extreme Weather Events in Western Province, Sri Lanka', presenter: 'Ashinsani Silva' }
          ]
        }
      ]
    },
    {
      dayLabel: 'Thursday, 26 November 2026',
      timeLabel: '1:30–3:00 p.m.  |  Technical Sessions 4–6',
      sessions: [
        {
          title: 'Technical Session 4',
          manuscripts: [
            { id: '106', title: 'Multi-objective Optimization of Traffic Signals Using Genetic Algorithm with Integrated Pedestrian Phase: A SUMO-Based Study', presenter: 'Muzammil Fahirul Islam' },
            { id: '150', title: 'Adapting Port Workforce Skill Transition for Container Port Automation', presenter: 'Thisarika Udarinie' },
            { id: '183', title: 'Test-Blind Training and Auditable Evidence Chains for Trustworthy RUL Evaluation in Aviation Maintenance Logistics', presenter: 'Dasun Yasantha' },
            { id: '168', title: 'Digitalizing Automotive Lifecycle Management: A Unified Architecture to Reduce Information Asymmetry and Vehicle Operating Costs', presenter: 'Navindu Prabath Jayalath' },
            { id: '177', title: 'Adoption Intention of Industry 4.0 Technologies in the Sri Lankan Construction Supply Chain: An Application of the UTAUT Model', presenter: 'Chamil Wansaja Senarathne' }
          ]
        },
        {
          title: 'Technical Session 5',
          manuscripts: [
            { id: '158', title: "Supply Planning and Logistics Capabilities for Responsible Consumption and Production Performance: Evidence from Sri Lanka's FMCG Industry", presenter: 'Maalik Majeed' },
            { id: '182', title: 'Critical Success Factors for Green Supply Chain Management in Sri Lankan Apparel Manufacturing Industry', presenter: 'Pankaja Geeth Madusara' },
            { id: '216', title: 'Analyzing the Factors Affecting Intention to Purchase Products with Sustainable Packaging: Evidence from Gen Z in Sri Lanka', presenter: 'Anupama Wijesinghe' },
            { id: '146', title: 'An Industry 5.0-Based Framework for Reconciling Resilience - Sustainability Trade-offs in Apparel Supply Chains: Insights from a Developing Economy', presenter: 'Kulandaivel Sachin' },
            { id: '188', title: 'Logistics Excellence Without Carbon Lock-In: A Cross-Country Benchmarking Framework for Green Supply Chain', presenter: 'Sasiru Sasanka' }
          ]
        },
        {
          title: 'Technical Session 6',
          manuscripts: [
            { id: '173', title: 'A Hybrid Approach for Assembly Job-shop Scheduling: A Case Study of a Light Fabrication Workshop', presenter: 'Osandi Palihakkara' },
            { id: '166', title: 'Technology-Enabled Reverse Logistics in Food and Beverage Manufacturing: Barriers, Solutions and Expert Perspectives', presenter: 'Erandika Subhashini Wijesekara' },
            { id: '169', title: 'Parallel vs. Task-Sharing Assembly Configurations for Disability Inclusion: An Analytical and Simulation Study', presenter: 'Ovindi Danuddara' },
            { id: '190', title: 'An investigation on closed loop logistics at fish landing and processing site: A case of Negombo fish market', presenter: 'Sawindi Fernando' },
            { id: '170', title: 'Price-Based Risk Monitoring in Agriculture: A Machine Learning Framework Using Wholesale Market Data', presenter: 'Chamal Hansika' }
          ]
        }
      ]
    }
  ];

  const extendedAbstractProgramme: ProgrammeBlock[] = [
    {
      dayLabel: 'Thursday, 26 November 2026',
      timeLabel: '3:30–5:00 p.m.  |  Technical Sessions 1–4',
      sessions: [
        {
          title: 'Technical Session 1',
          manuscripts: [
            { id: '140', title: 'Designing Sustainable Manufacturing System in the Era of Industry 4.0 and Circular Economy: An Overview', presenter: 'Rajesh Kumar Singh' },
            { id: '209', title: 'Lean Manufacturing Strategies to Minimize Time, Labor, And Resource Wastage in Bakery Production and Operations', presenter: 'Chathurika Harshani' },
            { id: '210', title: 'Impacts of Quality Control Practices on Manufacturing Efficiency, Cost Reduction, And Export Black Tea Production: A Case Study of Morawakkorale Tea Producers Co-Operative Society Limited', presenter: 'Tharindu Lakruwan' },
            { id: '211', title: 'Market Potential of "Lean, Mean, Green" Plant-Based Products in The Sri Lankan Food Service Sector: Evidence from a Selected Food Company', presenter: 'Nuwani Thishara' },
            { id: '214', title: 'Supplier and Transportation Factors Affecting pH Variation in Incoming Coconut Milk: Case of a Selected Food Processing Company in Sri Lanka', presenter: 'Binupama Methwanthi Abeyweera' },
            { id: '227', title: 'Learning the Line: Exploring Tacit Knowledge Transfer in a Selected Food Company in Sri Lanka', presenter: 'Rashini Sawindi Fernando' }
          ]
        },
        {
          title: 'Technical Session 2',
          manuscripts: [
            { id: '217', title: 'Is Marginalization a Structural Phenomenon? A Case of Artisan Supply Chains', presenter: 'Prof. Raja Usman Khalid' },
            { id: '191', title: 'Learning from Supply Disruptions: An Adaptive Immune System Perspective on PSM Resilience and Recovery', presenter: 'Jinadari Poornima' },
            { id: '234', title: 'Digital Transformation Technologies and Supply Chain Visibility in FMCG Supply Chains: The Mediating Role of Information Timeliness And The Moderating Role of Organizational Digital Maturity.', presenter: 'Kavinda Wickramasinghe' },
            { id: '240', title: 'Implications of Digital Product Passports on Supply Chain Transparency And Traceability in the EU Green Deal', presenter: 'Joseph Nikesh' },
            { id: '231', title: 'Improving PET Bottle Waste Collection Supply Chains in Sri Lanka', presenter: 'Chathurya Gamage' },
            { id: '249', title: 'Fuzzy-Based Risk Assessment of Climate-Related Supply Chain Disruptions in Agri-Food Supply Chains', presenter: 'Kalani Nimasha' }
          ]
        },
        {
          title: 'Technical Session 3',
          manuscripts: [
            { id: '238', title: 'Assessing the impact of European Union Circular Economy Action Plan on Global South Apparel Suppliers', presenter: 'Navodya Preethi' },
            { id: '259', title: 'Quantifying Structural Resilience in Multi-Echelon Supply Networks Using Percolation Theory', presenter: 'Chanka Weligamage' },
            { id: '148', title: 'Operational Limitations Affecting Air Export Operations at Bandaranaike International Airport: Airline Perspective', presenter: 'Thisaruni Dhananjana Wijebandara' },
            { id: '208', title: 'Supplier Selection Under Uncertainty in Airport City', presenter: 'Pranama Jayawardhana' },
            { id: '242', title: 'An Intelligent Human-Centred Decision Support Framework For Enhancing Air Cargo Disruption Management And Operational Resilience', presenter: 'Rusiru Malshan' },
            { id: '235', title: 'Bandaranaike International Airport Landside Vehicle Flow Analysis', presenter: 'Iman Thamindu Harischandr' }
          ]
        },
        {
          title: 'Technical Session 4',
          manuscripts: [
            { id: '223', title: 'Development of An AHP-Based Performance Evaluation Framework for Feeder Ports', presenter: 'Kavindaya Alvis Wanigasekara' },
            { id: '225', title: 'Exploring Strategic Opportunities of Quick And Flexible Expansion Alternatives for Transshipment Hubs: Port of Colombo As A Case Study', presenter: 'Nimasha Dilki Perera' },
            { id: '226', title: 'Dynamic Multimodal Framework for Efficient Inter-Terminal Transport In Transshipment Ports: A Case Study of Port of Colombo', presenter: 'Nipun Priyasanka' },
            { id: '233', title: 'Modelling the Diffusion of Automated Inter-Terminal Transportation across Multi-Terminal Ports using System Dynamics', presenter: 'Nikeshala Gunaratne' },
            { id: '237', title: 'An Integrated Framework for Port Operational Risk Assessment and Markov Chain Based Decision Support', presenter: 'Supun Aloka' }
          ]
        }
      ]
    },
    {
      dayLabel: 'Friday, 27 November 2026',
      timeLabel: '11:00 a.m.–12:30 p.m.  |  Technical Sessions 5–8',
      sessions: [
        {
          title: 'Technical Session 5',
          manuscripts: [
            { id: '197', title: 'Explainable AI for Pedestrian Mobility Planning: Integrating GPS, GIS, and Computer Vision to Evaluate Built-Environment Effects on Walking Speed', presenter: 'Harini Sawandi' },
            { id: '241', title: 'A Simulation-Based Digital Twin Framework For Multi-Modal Last-Mile Logistics Under Urban Flood Disruption', presenter: 'Lochana Minuwansala' },
            { id: '243', title: 'AI-Driven Optimization of UAV-Based Delivery Systems For Disaster Logistics', presenter: 'Sasith Harindra' },
            { id: '206', title: 'A Data-Driven Dynamic Vehicle Routing And Optimization Model For Sustainable Reverse Logistics Using Real-Time IoT and ERP Data: A Case Study Of The Beverage Industry', presenter: 'Matheesha Bhsahini' },
            { id: '255', title: 'Optimizing Perishable Product Distribution in Retail Chains Using an Integrated Inventory Routing Problem Framework', presenter: 'Dewmi Adithya' }
          ]
        },
        {
          title: 'Technical Session 6',
          manuscripts: [
            { id: '203', title: 'Price Dynamics, Economic Shock Effects, And Forecasting of Wholesale Capsicum Prices in Sri Lanka: A Time Series Analysis (2000-2025)', presenter: 'Hashini Wathsala' },
            { id: '218', title: 'Developing a Demand Forecasting Framework Using Daily Price Volatility in Perishable Agri Food Supply Chain', presenter: 'Diluki Navanjana' },
            { id: '224', title: 'Distributionally Robust Inventory Optimization For Perishable Goods In Dual-Channel Warehouses Under Demand And Lead Time Uncertainty', presenter: 'Hasindya Dulmini' },
            { id: '230', title: 'When Attribution and Causal Evidence Disagree: A Gated Explainable AI System for Demand Forecasting for a Sri Lankan Beverage Supply Chain', presenter: 'Thamindu Gunasinghe' },
            { id: '236', title: 'Effects of Human-AI Forecasting System Framing on Trust, Judgmental Adjustments, and Forecast Accuracy', presenter: 'Saritha Goonathilaka' },
            { id: '248', title: 'Forecast – Driven Production Planning Under Volatility', presenter: 'Laksandhi Jayawardane' }
          ]
        },
        {
          title: 'Technical Session 7',
          manuscripts: [
            { id: '207', title: 'Digital Twin Driven Optimization of Container Flow Using System-of-Digital-Twins Architecture Under Dynamic Demand', presenter: 'Vinuka Janandith Jayawickrama' },
            { id: '245', title: 'Literature Review on The Role of Technology and Digitalization in Improving Air Cargo Terminal Operational Efficiency', presenter: 'Lakshani Hirushima' },
            { id: '246', title: 'Measuring Digital Maturity: Linking to Service Level, Cost Efficiency, and Operational Resilience Outcomes in Cold Chain Logistics', presenter: 'Nelindi Nimethma' },
            { id: '250', title: 'Network Flow Degradation Modelling for Cybersecurity-Enabled Digital Supply Chains', presenter: 'Kithmina Bihara' },
            { id: '251', title: 'A Dynamic Hybrid ML-OR Framework for Risk-Aware Strategic Sourcing: A Rolling-Horizon Approach', presenter: 'Sheron Rackesh' },
            { id: '244', title: 'A Human-Centric Digital Twin Framework for Measuring Human-Robot Collaboration During Disruption Recovery in Third-Party Logistics Warehouses', presenter: 'R.K.A.D.I. Ranaweera' }
          ]
        },
        {
          title: 'Technical Session 8',
          manuscripts: [
            { id: '239', title: 'Evaluating the Applicability of Compact Storage Systems for Improving Space Utilization and Operational Efficiency in Urban Logistics Hubs', presenter: 'Pramith Lohan' },
            { id: '247', title: "Modelling Port Congestion Cascades in Sri Lanka's Apparel Export Supply Chain through an Epidemic Network Framework", presenter: 'Sandeepa Piyumal' },
            { id: '258', title: 'Identifying Risk Factors for Cycle Count Prioritization In Third-Party Logistics Warehouses: A Literature-Based Review', presenter: 'Amasha Senani Jayathilaka' },
            { id: '260', title: 'Beyond Dose-Level Correction Embedding Radioactive Decay in Strategic Supply Allocation for Therapeutic Radionuclides', presenter: 'Nethmi Apoorwa' },
            { id: '220', title: 'Export Marketing Strategies for UHT Organic Coconut Cream From Sri Lanka', presenter: 'Salani Nilesha Karunarathne' }
          ]
        }
      ]
    }
  ];

  return (
    <div className="bg-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top Right Curves */}
        <svg className="absolute top-0 right-0 w-1/2 h-1/2 opacity-20" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M400 0C400 110.457 310.457 200 200 200C89.543 200 0 110.457 0 0" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M450 0C450 138.071 338.071 250 200 250C61.929 250 -50 138.071 -50 0" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M500 0C500 165.685 365.685 300 200 300C34.315 300 -100 165.685 -100 0" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M550 0C550 193.299 393.299 350 200 350C6.701 350 -150 193.299 -150 0" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M600 0C600 220.914 420.914 400 200 400C-20.914 400 -200 220.914 -200 0" stroke="#B4A5ED" strokeWidth="1.5"/>
        </svg>
        
        {/* Bottom Left Curves */}
        <svg className="absolute bottom-0 left-0 w-1/2 h-1/2 opacity-20" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 500C100 389.543 189.543 300 300 300C410.457 300 500 389.543 500 500" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M50 500C50 361.929 161.929 250 300 250C438.071 250 550 361.929 550 500" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M0 500C0 334.315 134.315 200 300 200C465.685 200 600 334.315 600 500" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M-50 500C-50 306.701 106.701 150 300 150C493.299 150 650 306.701 650 500" stroke="#B4A5ED" strokeWidth="1.5"/>
          <path d="M-100 500C-100 279.086 79.086 100 300 100C520.914 100 700 279.086 700 500" stroke="#B4A5ED" strokeWidth="1.5"/>
        </svg>
      </div>

      {/* Page Header */}
      <section className="relative bg-gradient-to-r from-[#492B6F]/20 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Keynote Speakers
          </h1>
          <div className="w-24 h-1 bg-[#492B6F]"></div>
        </div>
      </section>

      {/* Intro Section */}
      <section ref={section1.elementRef} className={`relative py-16 animate-on-scroll ${section1.isVisible ? 'visible' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-gray-700 leading-relaxed">
              SCaLE 2026 will feature distinguished keynote speakers from academia, industry, and policy-making bodies.
            </p>
          </div> */}

          {/* Proposed Keynote Themes */}
          <div className="max-w-5xl mx-auto">
            
            {/* Keynote Speakers */}
            <div className="space-y-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Keynote Speakers</h2>
              
              {/* Speaker 1 - Amila */}
              {/* <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-1 bg-gradient-to-br from-[#492B6F]/20 to-white p-8 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-[#492B6F]/30 rounded-full blur-2xl"></div>
                      <img 
                        src={amilaImage} 
                        alt="Prof. Amila Thibbotuwawa" 
                        className="relative w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2 p-8">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Prof. Amila Thibbotuwawa</h3>
                      <p className="text-lg text-[#492B6F] font-semibold mb-1">Conference Chair</p>
                      <p className="text-gray-600">University of Moratuwa, Sri Lanka</p>
                    </div>
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Professor Amila Thibbotuwawa serves as the Conference Chair for SCaLE 2026. With extensive expertise in supply chain and logistics engineering, Prof. Thibbotuwawa has been instrumental in advancing research and education in the field, particularly in the context of emerging economies.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-[#492B6F]/10 text-[#492B6F] rounded-full text-sm font-medium">Supply Chain Engineering</span>
                        <span className="px-3 py-1 bg-[#492B6F]/10 text-[#492B6F] rounded-full text-sm font-medium">Logistics Systems</span>
                        <span className="px-3 py-1 bg-[#492B6F]/10 text-[#492B6F] rounded-full text-sm font-medium">Operations Research</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}

              {/* Additional Speakers - TBD */}
              {/* <div className="bg-gradient-to-r from-[#492B6F]/10 to-white p-12 rounded-xl border-2 border-[#492B6F]/30 text-center">
                <div className="max-w-2xl mx-auto">
                  <div className="w-20 h-20 bg-[#492B6F]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-[#492B6F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Additional Keynote Speakers</h3>
                  <p className="text-lg text-gray-600">To Be Announced</p>
                  <p className="text-gray-500 mt-4">We are pleased to confirm additional distinguished keynote speakers who will share their expertise at SCaLE 2026. Details will be announced soon.</p>
                </div>
              </div> */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Speaker 1 - Prof. Jayakrishna Kandasamy */}
                <div className="relative bg-white shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow text-center p-8">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-[#492B6F]/30 blur-2xl"></div>
                      <img
                        src="/jayakrishna.jpeg"
                        alt="Prof. Jayakrishna Kandasamy"
                        className="relative w-52 h-52 object-cover border-4 border-[#492B6F]/20 shadow-lg"
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#492B6F] uppercase tracking-wide mb-2">
                    Prof. Jayakrishna Kandasamy
                  </h3>
                  <div className="bg-[#492B6F]/10 px-4 py-2 mb-6">
                    <p className="text-[#492B6F] font-bold text-lg">Professor</p>
                    <p className="text-gray-600 text-sm font-bold">
                      School of Mechanical Engineering,<br />
                      Vellore Institute of Technology, India
                    </p>
                  </div>
                  <div className="bg-[#492B6F] px-4 py-3">
                    <p className="text-white font-bold text-sm leading-snug">
                      Artificial Intelligence and Predictive Analytics in Supply Chain Operations
                    </p>
                  </div>
                </div>

                {/* Speaker 2 - Prof. Amal S. Kumarage */}
                <div className="relative bg-white shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow text-center p-8">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-[#492B6F]/30 blur-2xl"></div>
                      <img
                        src="/images/oc/ac/amal.jpg"
                        alt="Prof. Amal S. Kumarage"
                        className="relative w-52 h-52 object-cover border-4 border-[#492B6F]/20 shadow-lg"
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#492B6F] uppercase tracking-wide mb-2">
                    Prof. Amal S. Kumarage
                  </h3>
                  <div className="bg-[#492B6F]/10 px-4 py-2 mb-6">
                    <p className="text-[#492B6F] font-bold text-lg">Emeritus Professor</p>
                    <p className="text-gray-600 text-sm font-bold">
                      Department of Transport Management<br />
                      and Logistics Engineering, University of Moratuwa
                    </p>
                  </div>
                  <div className="bg-[#492B6F] px-4 py-3">
                    <p className="text-white font-bold text-sm leading-snug">
                      From Analysis to Engineering Design: Integrating Supply Chains, Logistics and Mobility
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Programme */}
      <section ref={section2.elementRef} className={`relative py-16 bg-gray-50/50 animate-on-scroll ${section2.isVisible ? 'visible' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Conference Agenda</h2>
              <div className="w-24 h-1 bg-[#492B6F] mx-auto"></div>
            </div>

            <div className="bg-white shadow-xl border border-gray-200 overflow-hidden">
              {/* Day 1 */}
              <div className="bg-[#492B6F] text-white px-6 py-3">
                <h3 className="font-bold text-sm md:text-base tracking-wide">
                  DAY 1 | THURSDAY, 26 NOVEMBER 2026
                </h3>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 text-sm text-gray-700 bg-[#492B6F]/10 border-b-2 border-[#492B6F]/30">
                <svg className="w-4 h-4 text-[#492B6F] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-bold text-[#492B6F]">VENUE</span>{' '}
                TMLE Building, University of Moratuwa : TMLE Seminar Hall{' '}
                <span className="text-gray-400">|</span>{' '}
                <ExternalLink
                  href="https://maps.app.goo.gl/zrzR2g8wFY2bgZfZ9"
                  className="text-[#492B6F] font-semibold underline hover:no-underline"
                >
                  View location on Google Maps
                </ExternalLink>
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {day1Schedule.map((row, i) => (
                    <tr key={i} className={i % 2 === 1 ? 'bg-[#492B6F]/5' : ''}>
                      <td className="px-6 py-2.5 font-bold text-[#492B6F] whitespace-nowrap align-top w-56">
                        {row.time}
                      </td>
                      <td className="px-6 py-2.5 text-gray-800">{row.event}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Day 2 */}
              <div className="bg-[#492B6F] text-white px-6 py-3">
                <h3 className="font-bold text-sm md:text-base tracking-wide">
                  DAY 2 | FRIDAY, 27 NOVEMBER 2026
                </h3>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 text-sm text-gray-700 bg-[#492B6F]/10 border-b-2 border-[#492B6F]/30">
                <svg className="w-4 h-4 text-[#492B6F] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-bold text-[#492B6F]">VENUE</span>{' '}
                TMLE Building, University of Moratuwa : TMLE Seminar Hall{' '}
                <span className="text-gray-400">|</span>{' '}
                <ExternalLink
                  href="https://maps.app.goo.gl/zrzR2g8wFY2bgZfZ9"
                  className="text-[#492B6F] font-semibold underline hover:no-underline"
                >
                  View location on Google Maps
                </ExternalLink>
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {day2Schedule.map((row, i) => (
                    <tr key={i} className={i % 2 === 1 ? 'bg-[#492B6F]/5' : ''}>
                      <td className="px-6 py-2.5 font-bold text-[#492B6F] whitespace-nowrap align-top w-56">
                        {row.time}
                      </td>
                      <td className="px-6 py-2.5 text-gray-800">{row.event}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Gala Dinner Venue - Highlighted, separate from the schedule table */}
            <div className="mt-8 bg-gradient-to-r from-[#492B6F]/10 to-white border-2 border-[#492B6F] p-6 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[#492B6F] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#492B6F] uppercase tracking-wide mb-1">
                  Gala Dinner Venue
                </p>
                <p className="text-lg font-bold text-gray-900">Hotel Aknara Water Front</p>
                <p className="text-sm text-gray-600 mt-1">
                  51/9 Sri Gnanasena Mawatha, Gorakapola–Panadura Road, Panadura 12500, Sri Lanka{' '}
                  <span className="text-gray-400">|</span>{' '}
                  <ExternalLink
                    href="https://www.google.com/maps/search/?api=1&query=Hotel+Aknara+Water+Front+Panadura+Sri+Lanka"
                    className="text-[#492B6F] font-semibold underline hover:no-underline"
                  >
                    View venue on Google Maps
                  </ExternalLink>
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-500 italic mt-4 text-center">
              *Note: Session chairs and room assignments for each technical session will be communicated separately.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Session Programme */}
      <section className="relative py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Technical Session Programme</h2>
              <div className="w-24 h-1 bg-[#492B6F] mx-auto"></div>
            </div>

            {/* Full Paper Presentations */}
            <div className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Full Paper Presentations</h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/templates/SCaLE_2026_Full_Paper_Presentation_Guidelines.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#492B6F] text-white text-sm font-semibold px-4 py-2.5 hover:bg-[#3a2158] transition-colors shadow-sm w-fit"
                  >
                    Download Presentation Guidelines (PDF)
                  </a>
                  <a
                    href="/templates/SCaLE_2026_Template.pptx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#492B6F] text-[#492B6F] text-sm font-semibold px-4 py-2.5 hover:bg-[#492B6F]/10 transition-colors w-fit"
                  >
                    Download Presentation Template (PPTX)
                  </a>
                </div>
              </div>
              {fullPaperProgramme.map((block, bi) => (
                <div key={bi} className="mb-10 last:mb-0">
                  <div className="inline-flex flex-wrap items-center gap-2 bg-[#492B6F]/10 border-2 border-[#492B6F]/20 px-5 py-2.5 mb-6">
                    <span className="text-sm font-bold text-[#492B6F]">{block.timeLabel}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm font-semibold text-gray-600">{block.dayLabel}</span>
                  </div>
                  <div className={`grid ${gridColsClass[block.sessions.length]} gap-5`}>
                    {block.sessions.map((session, si) => (
                      <div key={si}>
                        <div className="bg-[#492B6F] text-white px-4 py-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-wide">{session.title}</h4>
                        </div>
                        <div className="border border-t-0 border-gray-200 divide-y divide-gray-100">
                          {session.manuscripts.map((m) => (
                            <div key={m.id} className="p-4 odd:bg-[#492B6F]/5">
                              <p className="text-[10px] font-bold text-[#492B6F] uppercase tracking-wide">
                                Manuscript ID {m.id}
                              </p>
                              <p className="text-sm font-semibold text-gray-900 leading-snug mt-1">
                                {m.title}
                              </p>
                              <p className="text-xs text-gray-600 mt-1">Presenter: {m.presenter}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Extended Abstract Presentations */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Extended Abstract Presentations</h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/templates/SCaLE_2026_Extended_Abstract_Presentation_Guidelines.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#492B6F] text-white text-sm font-semibold px-4 py-2.5 hover:bg-[#3a2158] transition-colors shadow-sm w-fit"
                  >
                    Download Presentation Guidelines (PDF)
                  </a>
                  <a
                    href="/templates/SCaLE_2026_Template.pptx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#492B6F] text-[#492B6F] text-sm font-semibold px-4 py-2.5 hover:bg-[#492B6F]/10 transition-colors w-fit"
                  >
                    Download Presentation Template (PPTX)
                  </a>
                </div>
              </div>
              {extendedAbstractProgramme.map((block, bi) => (
                <div key={bi} className="mb-10 last:mb-0">
                  <div className="inline-flex flex-wrap items-center gap-2 bg-[#492B6F]/10 border-2 border-[#492B6F]/20 px-5 py-2.5 mb-6">
                    <span className="text-sm font-bold text-[#492B6F]">{block.timeLabel}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm font-semibold text-gray-600">{block.dayLabel}</span>
                  </div>
                  <div className={`grid ${gridColsClass[block.sessions.length]} gap-5`}>
                    {block.sessions.map((session, si) => (
                      <div key={si}>
                        <div className="bg-[#492B6F] text-white px-4 py-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-wide">{session.title}</h4>
                        </div>
                        <div className="border border-t-0 border-gray-200 divide-y divide-gray-100">
                          {session.manuscripts.map((m) => (
                            <div key={m.id} className="p-4 odd:bg-[#492B6F]/5">
                              <p className="text-[10px] font-bold text-[#492B6F] uppercase tracking-wide">
                                Manuscript ID {m.id}
                              </p>
                              <p className="text-sm font-semibold text-gray-900 leading-snug mt-1">
                                {m.title}
                              </p>
                              <p className="text-xs text-gray-600 mt-1">Presenter: {m.presenter}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proposed Keynote Themes */}
      {/* <section className="relative py-16 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Proposed Keynote Themes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-8 border-2 border-[#492B6F] shadow-md">
                <div className="w-16 h-16 bg-[#492B6F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 text-center mb-3">Resilient Supply Chains</h3>
                <p className="text-gray-600 text-center text-sm">
                  Engineering resilient supply chains in developing and emerging economies
                </p>
              </div>

              <div className="bg-white p-8 border-2 border-[#492B6F] shadow-md">
                <div className="w-16 h-16 bg-[#492B6F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 text-center mb-3">Digital Transformation</h3>
                <p className="text-gray-600 text-center text-sm">
                  Digital transformation and smart logistics systems
                </p>
              </div>

              <div className="bg-white p-8 border-2 border-[#492B6F] shadow-md">
                <div className="w-16 h-16 bg-[#492B6F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 text-center mb-3">Future Skills</h3>
                <p className="text-gray-600 text-center text-sm">
                  Future skills and human capital for supply chain engineering
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
}

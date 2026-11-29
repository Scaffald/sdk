import { DEFAULT_CONFIG, type ScaffaldConfig, type ScaffaldConfigInternal } from './config.js'
import { HttpClient, type RateLimitInfo } from './http/client.js'
import { Auth } from './resources/auth.js'
import { Jobs } from './resources/jobs.js'
import { Applications } from './resources/applications.js'
import { Profiles } from './resources/profiles.js'
import { Industries } from './resources/industries.js'
import { Organizations } from './resources/organizations.js'
import { Teams } from './resources/teams.js'
import { Prerequisites } from './resources/prerequisites.js'
import { Legal } from './resources/legal.js'
import { ApiKeys } from './resources/api-keys.js'
import { WebhooksManagement } from './resources/webhooks-management.js'
import { Connections } from './resources/connections.js'
import { Follows } from './resources/follows.js'
import { Moderation } from './resources/moderation.js'
import { Compliance } from './resources/compliance.js'
import { Scheduling } from './resources/scheduling.js'
import { Engagement } from './resources/engagement.js'
import { BackgroundChecks } from './resources/background-checks.js'
import { Inquiries } from './resources/inquiries.js'
import { WorkLogs } from './resources/work-logs.js'
import { Tasks } from './resources/tasks.js'
import { Punchlists } from './resources/punchlists.js'
import { Skills } from './resources/skills.js'
import { Experience } from './resources/experience.js'
import { Employment } from './resources/employment.js'
import { Education } from './resources/education.js'
import { Certifications } from './resources/certifications.js'
import { ProfileWidgets } from './resources/profile-widgets.js'
import { ProfileCompletion } from './resources/profile-completion.js'
import { ProfileImport } from './resources/profile-import.js'
import { Notifications } from './resources/notifications.js'
import { Employers } from './resources/employers.js'
import { ONET } from './resources/onet.js'
import { Portfolio } from './resources/portfolio.js'
import { Reviews } from './resources/reviews.js'
import { ReviewLinks } from './resources/review-links.js'
import { Invites } from './resources/invites.js'
import { Newsletter } from './resources/newsletter.js'
import { Projects } from './resources/projects.js'
import { ProfileViews } from './resources/profile-views.js'
import { UserProfiles } from './resources/user-profiles.js'
import { Workers } from './resources/workers.js'
import { OfficeUsers } from './resources/office-users.js'
import { OfficeUniversities } from './resources/office-universities.js'
import { OfficeCertifications } from './resources/office-certifications.js'
import { PersonalityAssessments } from './resources/personality-assessment.js'
import { Feedback } from './resources/feedback.js'
import { IdVerification } from './resources/id-verification.js'
import { SuccessFees } from './resources/success-fees.js'
import { StripeSettings } from './resources/stripe-settings.js'
import { News } from './resources/news.js'
import { DocumentsStorage } from './resources/documents-storage.js'
import { LegalAgreements } from './resources/legal-agreements.js'
import { NotificationsAdmin } from './resources/notifications-admin.js'
import { AccountDeletion } from './resources/account-deletion.js'
// biome-ignore lint/suspicious/noShadowRestrictedNames: resource class named Map by design
import { Map } from './resources/map.js'
import { Resume } from './resources/resume.js'
import { OAuthManagement } from './resources/oauth-management.js'
import { OfficeOrganizations } from './resources/office-organizations.js'
import { OfficeSettings } from './resources/office-settings.js'
import { OfficeStorage } from './resources/office-storage.js'
import { ProfileWizard } from './resources/profile-wizard.js'
import { CCPA } from './resources/ccpa.js'
import { Payments } from './resources/payments.js'
import { SkillAnalytics } from './resources/skill-analytics.js'
import { Communities } from './resources/communities.js'
import { CommunityPosts } from './resources/community-posts.js'
import { CommunityComments } from './resources/community-comments.js'
import { CommunityRatings } from './resources/community-ratings.js'
import { CommunityInteractions } from './resources/community-interactions.js'
import { CommunityReputation } from './resources/community-reputation.js'
import { CommunitySkills } from './resources/community-skills.js'
import { OfficeCommunities } from './resources/office-communities.js'
import { Analytics } from './resources/analytics.js'

export class Scaffald {
  private http: HttpClient

  public readonly auth: Auth
  public readonly jobs: Jobs
  public readonly applications: Applications
  public readonly profiles: Profiles
  public readonly industries: Industries
  public readonly organizations: Organizations
  public readonly teams: Teams
  public readonly prerequisites: Prerequisites
  public readonly legal: Legal
  public readonly apiKeys: ApiKeys
  public readonly webhooks: WebhooksManagement
  public readonly connections: Connections
  public readonly follows: Follows
  public readonly moderation: Moderation
  public readonly compliance: Compliance
  public readonly scheduling: Scheduling
  public readonly engagement: Engagement
  public readonly backgroundChecks: BackgroundChecks
  public readonly inquiries: Inquiries
  public readonly workLogs: WorkLogs
  public readonly tasks: Tasks
  public readonly punchlists: Punchlists
  public readonly skills: Skills
  public readonly experience: Experience
  public readonly employment: Employment
  public readonly education: Education
  public readonly certifications: Certifications
  public readonly profileWidgets: ProfileWidgets
  public readonly profileCompletion: ProfileCompletion
  public readonly profileImport: ProfileImport
  public readonly notifications: Notifications
  public readonly employers: Employers
  public readonly onet: ONET
  public readonly portfolio: Portfolio
  public readonly reviews: Reviews
  public readonly reviewLinks: ReviewLinks
  public readonly invites: Invites
  public readonly newsletter: Newsletter
  public readonly projects: Projects
  public readonly profileViews: ProfileViews
  public readonly userProfiles: UserProfiles
  public readonly workers: Workers
  public readonly officeUsers: OfficeUsers
  public readonly officeUniversities: OfficeUniversities
  public readonly officeCertifications: OfficeCertifications
  public readonly personalityAssessments: PersonalityAssessments
  public readonly feedback: Feedback
  public readonly idVerification: IdVerification
  public readonly successFees: SuccessFees
  public readonly stripeSettings: StripeSettings
  public readonly news: News
  public readonly documentsStorage: DocumentsStorage
  public readonly legalAgreements: LegalAgreements
  public readonly notificationsAdmin: NotificationsAdmin
  public readonly accountDeletion: AccountDeletion
  public readonly map: Map
  public readonly resume: Resume
  public readonly oauthManagement: OAuthManagement
  public readonly officeOrganizations: OfficeOrganizations
  public readonly officeSettings: OfficeSettings
  public readonly officeStorage: OfficeStorage
  public readonly profileWizard: ProfileWizard
  public readonly ccpa: CCPA
  public readonly payments: Payments
  public readonly skillAnalytics: SkillAnalytics
  public readonly communities: Communities
  public readonly communityPosts: CommunityPosts
  public readonly communityComments: CommunityComments
  public readonly communityRatings: CommunityRatings
  public readonly communityInteractions: CommunityInteractions
  public readonly communityReputation: CommunityReputation
  public readonly communitySkills: CommunitySkills
  public readonly officeCommunities: OfficeCommunities
  public readonly analytics: Analytics

  constructor(config: ScaffaldConfig) {
    if (!config.apiKey && !config.accessToken && !config.supabaseToken && !config.anonKey) {
      throw new Error('Either apiKey, accessToken, supabaseToken, or anonKey must be provided')
    }

    const internalConfig: ScaffaldConfigInternal = {
      ...DEFAULT_CONFIG,
      ...config,
    }

    this.http = new HttpClient(internalConfig)
    this.auth = new Auth(this.http)
    this.jobs = new Jobs(this.http)
    this.applications = new Applications(this.http)
    this.profiles = new Profiles(this.http)
    this.industries = new Industries(this.http)
    this.organizations = new Organizations(this.http)
    this.teams = new Teams(this.http)
    this.prerequisites = new Prerequisites(this.http)
    this.legal = new Legal(this.http)
    this.apiKeys = new ApiKeys(this.http)
    this.webhooks = new WebhooksManagement(this.http)
    this.connections = new Connections(this.http)
    this.follows = new Follows(this.http)
    this.moderation = new Moderation(this.http)
    this.compliance = new Compliance(this.http)
    this.scheduling = new Scheduling(this.http)
    this.engagement = new Engagement(this.http)
    this.backgroundChecks = new BackgroundChecks(this.http)
    this.inquiries = new Inquiries(this.http)
    this.workLogs = new WorkLogs(this.http)
    this.tasks = new Tasks(this.http)
    this.punchlists = new Punchlists(this.http)
    this.skills = new Skills(this.http)
    this.experience = new Experience(this.http)
    this.employment = new Employment(this.http)
    this.education = new Education(this.http)
    this.certifications = new Certifications(this.http)
    this.profileWidgets = new ProfileWidgets(this.http)
    this.profileCompletion = new ProfileCompletion(this.http)
    this.profileImport = new ProfileImport(this.http)
    this.notifications = new Notifications(this.http)
    this.employers = new Employers(this.http)
    this.onet = new ONET(this.http)
    this.portfolio = new Portfolio(this.http)
    this.reviews = new Reviews(this.http)
    this.reviewLinks = new ReviewLinks(this.http)
    this.invites = new Invites(this.http)
    this.newsletter = new Newsletter(this.http)
    this.projects = new Projects(this.http)
    this.profileViews = new ProfileViews(this.http)
    this.userProfiles = new UserProfiles(this.http)
    this.workers = new Workers(this.http)
    this.officeUsers = new OfficeUsers(this.http)
    this.officeUniversities = new OfficeUniversities(this.http)
    this.officeCertifications = new OfficeCertifications(this.http)
    this.personalityAssessments = new PersonalityAssessments(this.http)
    this.feedback = new Feedback(this.http)
    this.idVerification = new IdVerification(this.http)
    this.successFees = new SuccessFees(this.http)
    this.stripeSettings = new StripeSettings(this.http)
    this.news = new News(this.http)
    this.documentsStorage = new DocumentsStorage(this.http)
    this.legalAgreements = new LegalAgreements(this.http)
    this.notificationsAdmin = new NotificationsAdmin(this.http)
    this.accountDeletion = new AccountDeletion(this.http)
    this.map = new Map(this.http)
    this.resume = new Resume(this.http)
    this.oauthManagement = new OAuthManagement(this.http)
    this.officeOrganizations = new OfficeOrganizations(this.http)
    this.officeSettings = new OfficeSettings(this.http)
    this.officeStorage = new OfficeStorage(this.http)
    this.profileWizard = new ProfileWizard(this.http)
    this.ccpa = new CCPA(this.http)
    this.payments = new Payments(this.http)
    this.skillAnalytics = new SkillAnalytics(this.http)
    this.communities = new Communities(this.http)
    this.communityPosts = new CommunityPosts(this.http)
    this.communityComments = new CommunityComments(this.http)
    this.communityRatings = new CommunityRatings(this.http)
    this.communityInteractions = new CommunityInteractions(this.http)
    this.communityReputation = new CommunityReputation(this.http)
    this.communitySkills = new CommunitySkills(this.http)
    this.officeCommunities = new OfficeCommunities(this.http)
    this.analytics = new Analytics(this.http)
  }

  getRateLimitInfo(): RateLimitInfo | undefined {
    return this.http.getRateLimitInfo()
  }
}

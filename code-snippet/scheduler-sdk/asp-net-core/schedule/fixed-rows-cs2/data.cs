public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    ViewBag.Members = GetMembers();
    ViewBag.ResourceNames = new string[] { "Members" };
    return View();
}

// Monday of the current week, so the sample always shows current data.
public DateTime WeekStart()
{
    DateTime today = DateTime.Today;
    return today.AddDays(-(((int)today.DayOfWeek + 6) % 7));
}

public List<MemberData> GetMembers()
{
    List<MemberData> members = new List<MemberData>();
    members.Add(new MemberData { id = 1, text = "Amelia Watson", designation = "Engineering Manager", color = "#ea7a57", @fixed = true });
    members.Add(new MemberData { id = 2, text = "Daniel Carter", designation = "Delivery Lead", color = "#357cd2", @fixed = true });
    members.Add(new MemberData { id = 3, text = "Sophia Reynolds", designation = "Product Manager", color = "#7fa900", @fixed = false });
    members.Add(new MemberData { id = 4, text = "Liam Foster", designation = "Tech Lead", color = "#df5286", @fixed = false });
    members.Add(new MemberData { id = 5, text = "Olivia Bennett", designation = "Senior Developer", color = "#00bdae", @fixed = false });
    members.Add(new MemberData { id = 6, text = "Noah Mitchell", designation = "Senior Developer", color = "#fec200", @fixed = false });
    members.Add(new MemberData { id = 7, text = "Emma Collins", designation = "Developer", color = "#5978ee", @fixed = false });
    members.Add(new MemberData { id = 8, text = "Ethan Brooks", designation = "Developer", color = "#1aaa55", @fixed = false });
    members.Add(new MemberData { id = 9, text = "Ava Morgan", designation = "Developer", color = "#865fcf", @fixed = false });
    members.Add(new MemberData { id = 10, text = "Lucy Hayes", designation = "QA Lead", color = "#f57f17", @fixed = false });
    members.Add(new MemberData { id = 11, text = "Mason Clark", designation = "QA Engineer", color = "#cb6bb2", @fixed = false });
    members.Add(new MemberData { id = 12, text = "Isla Turner", designation = "UX Designer", color = "#56ca85", @fixed = false });
    members.Add(new MemberData { id = 13, text = "Leo Parker", designation = "UX Designer", color = "#e91e63", @fixed = false });
    members.Add(new MemberData { id = 14, text = "Chloe Diaz", designation = "Scrum Master", color = "#00bcd4", @fixed = false });
    members.Add(new MemberData { id = 15, text = "Henry Walsh", designation = "DevOps Engineer", color = "#ff9800", @fixed = false });
    members.Add(new MemberData { id = 16, text = "Grace Simmons", designation = "Business Analyst", color = "#9c27b0", @fixed = false });
    members.Add(new MemberData { id = 17, text = "Oscar Reed", designation = "Support Engineer", color = "#3f51b5", @fixed = false });
    members.Add(new MemberData { id = 18, text = "Ruby Nash", designation = "Developer", color = "#8bc34a", @fixed = false });
    members.Add(new MemberData { id = 19, text = "Aiden Cole", designation = "Developer", color = "#ff5722", @fixed = false });
    members.Add(new MemberData { id = 20, text = "Zoe Ellis", designation = "Intern", color = "#795548", @fixed = false });
    return members;
}

public List<AppointmentData> GetScheduleData()
{
    List<MemberData> members = GetMembers();
    List<Block> primaryBlocks = new List<Block>();
    primaryBlocks.Add(new Block("Sprint Planning", new string[] { "Engineering Manager", "Delivery Lead", "Product Manager", "Tech Lead", "Scrum Master" }));
    primaryBlocks.Add(new Block("Architecture Review", new string[] { "Engineering Manager", "Tech Lead", "Senior Developer" }));
    primaryBlocks.Add(new Block("Feature Development", new string[] { "Tech Lead", "Senior Developer", "Developer" }));
    primaryBlocks.Add(new Block("Code Review & Refactoring", new string[] { "Senior Developer", "Developer" }));
    primaryBlocks.Add(new Block("QA Regression Suite", new string[] { "QA Lead", "QA Engineer" }));
    primaryBlocks.Add(new Block("UX Design Sprint", new string[] { "UX Designer" }));
    primaryBlocks.Add(new Block("Release Readiness", new string[] { "Engineering Manager", "Delivery Lead", "QA Lead", "DevOps Engineer" }));
    primaryBlocks.Add(new Block("CI/CD Pipeline Optimization", new string[] { "DevOps Engineer" }));
    primaryBlocks.Add(new Block("Client Demos & Feedback", new string[] { "Product Manager", "Business Analyst" }));
    primaryBlocks.Add(new Block("Scrum Ceremonies", new string[] { "Scrum Master" }));
    primaryBlocks.Add(new Block("Support Queue Triage", new string[] { "Support Engineer" }));
    primaryBlocks.Add(new Block("Production Deployment", new string[] { "DevOps Engineer", "Tech Lead", "Engineering Manager" }));
    primaryBlocks.Add(new Block("Research Spike", new string[] { "Developer" }));
    primaryBlocks.Add(new Block("Stakeholder Sync", new string[] { "Engineering Manager", "Product Manager", "Business Analyst" }));
    primaryBlocks.Add(new Block("Mentoring & Onboarding", new string[] { "Tech Lead", "Senior Developer", "Intern" }));
    primaryBlocks.Add(new Block("Design Review Session", new string[] { "UX Designer", "Product Manager" }));
    primaryBlocks.Add(new Block("Bug Triage", new string[] { "QA Lead", "Developer" }));

    double[][] dayPatterns = new double[][]
    {
        new double[] { 4.5, 5 }, new double[] { 5, 4.5 }, new double[] { 3, 3.5, 3 }, new double[] { 6, 3.5 },
        new double[] { 3.5, 6 }, new double[] { 4, 5.5 }, new double[] { 5.5, 4 }, new double[] { 3, 3, 3.5 }
    };

    DateTime weekStart = WeekStart();
    List<AppointmentData> appointments = new List<AppointmentData>();
    int id = 1;
    foreach (MemberData member in members)
    {
        List<Block> pool = primaryBlocks.FindAll(b => Array.IndexOf(b.roles, member.designation) != -1);
        for (int day = 0; day < 5; day++)
        {
            DateTime dayDate = weekStart.AddDays(day);
            double[] pattern = dayPatterns[(member.id * 7 + day * 13) % dayPatterns.Length];
            double cursor = 9;
            for (int slot = 0; slot < pattern.Length; slot++)
            {
                Block block = pool.Count > 0 ?
                    pool[(member.id * 3 + day * 5 + slot * 7) % pool.Count] : new Block("Focus Time", new string[] { });
                DateTime start = dayDate.AddHours(Math.Floor(cursor)).AddMinutes((cursor % 1) * 60);
                appointments.Add(new AppointmentData
                {
                    Id = id++,
                    Subject = block.subject,
                    StartTime = start,
                    EndTime = start.AddMinutes(pattern[slot] * 60),
                    MemberId = member.id
                });
                cursor += pattern[slot] + 0.5;
            }
        }
    }
    return appointments;
}

public class MemberData
{
    public int id { get; set; }
    public string text { get; set; }
    public string designation { get; set; }
    public string color { get; set; }
    public bool @fixed { get; set; }
}

public class Block
{
    public string subject { get; set; }
    public string[] roles { get; set; }

    public Block(string subject, string[] roles)
    {
        this.subject = subject;
        this.roles = roles;
    }
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public int MemberId { get; set; }
}
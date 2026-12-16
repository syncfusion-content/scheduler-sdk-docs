public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    return View();
}

public List<AppointmentData> GetScheduleData()
{
    int year = DateTime.Now.Year;
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    { Id = 1, Subject = "Kickoff", StartTime = new DateTime(year, 1, 2, 9, 0, 0), EndTime = new DateTime(year, 1, 2, 10, 30, 0) });
    appData.Add(new AppointmentData
    { Id = 2, Subject = "Design Review", StartTime = new DateTime(year, 1, 5, 13, 15, 0), EndTime = new DateTime(year, 1, 5, 14, 45, 0) });
    appData.Add(new AppointmentData
    { Id = 3, Subject = "Sprint Planning", StartTime = new DateTime(year, 1, 7, 9, 15, 0), EndTime = new DateTime(year, 1, 7, 10, 45, 0) });
    appData.Add(new AppointmentData
    { Id = 4, Subject = "Team Sync", StartTime = new DateTime(year, 1, 7, 11, 0, 0), EndTime = new DateTime(year, 1, 7, 12, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 5, Subject = "Client Call", StartTime = new DateTime(year, 1, 8, 14, 0, 0), EndTime = new DateTime(year, 1, 8, 15, 30, 0) });
    appData.Add(new AppointmentData
    { Id = 6, Subject = "Retrospective", StartTime = new DateTime(year, 1, 12, 10, 0, 0), EndTime = new DateTime(year, 1, 12, 11, 30, 0) });
    appData.Add(new AppointmentData
    { Id = 7, Subject = "Release Check", StartTime = new DateTime(year, 1, 15, 9, 0, 0), EndTime = new DateTime(year, 1, 15, 10, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 8, Subject = "Sprint Review", StartTime = new DateTime(year, 1, 16, 10, 0, 0), EndTime = new DateTime(year, 1, 16, 11, 30, 0) });
    appData.Add(new AppointmentData
    { Id = 9, Subject = "Backlog Refinement", StartTime = new DateTime(year, 1, 19, 13, 0, 0), EndTime = new DateTime(year, 1, 19, 14, 30, 0) });
    appData.Add(new AppointmentData
    { Id = 10, Subject = "Architecture Workshop", StartTime = new DateTime(year, 1, 22, 9, 30, 0), EndTime = new DateTime(year, 1, 22, 12, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 11, Subject = "Stakeholder Update", StartTime = new DateTime(year, 1, 25, 14, 0, 0), EndTime = new DateTime(year, 1, 25, 15, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 12, Subject = "Testing Session", StartTime = new DateTime(year, 1, 28, 10, 0, 0), EndTime = new DateTime(year, 1, 28, 12, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 13, Subject = "Release Planning", StartTime = new DateTime(year, 1, 31, 9, 0, 0), EndTime = new DateTime(year, 1, 31, 11, 0, 0) });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
}

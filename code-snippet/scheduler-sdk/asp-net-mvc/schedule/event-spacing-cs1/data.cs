public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    List<OwnerData> owners = new List<OwnerData>();
    owners.Add(new OwnerData { Text = "Nancy", Id = 1, Color = "#1aaa55" });
    owners.Add(new OwnerData { Text = "Steven", Id = 2, Color = "#357cd2" });
    ViewBag.Owners = owners;
    string[] resources = new string[] { "Owners" };
    ViewBag.ResourceNames = resources;
    return View();
}

public class OwnerData
{
    public string Text { get; set; }
    public int Id { get; set; }
    public string Color { get; set; }
}

// Events are generated from the current date so the sample always shows fresh data.
public DateTime At(int dayOffset, int hour, int minute = 0)
{
    DateTime weekStart = DateTime.Today.AddDays(-(int)DateTime.Today.DayOfWeek);
    return weekStart.AddDays(dayOffset).AddHours(hour).AddMinutes(minute);
}

public List<AppointmentData> GetScheduleData()
{
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    { Id = 1, Subject = "Team meeting", StartTime = At(1, 9), EndTime = At(1, 10), OwnerId = 1 });
    appData.Add(new AppointmentData
    { Id = 2, Subject = "Client call", StartTime = At(1, 9, 30), EndTime = At(1, 11), OwnerId = 1 });
    appData.Add(new AppointmentData
    { Id = 3, Subject = "Design review", StartTime = At(1, 9, 45), EndTime = At(1, 11, 30), OwnerId = 1 });
    appData.Add(new AppointmentData
    { Id = 4, Subject = "Development", StartTime = At(2, 11), EndTime = At(2, 13), OwnerId = 2 });
    appData.Add(new AppointmentData
    { Id = 5, Subject = "Code review", StartTime = At(2, 11, 30), EndTime = At(2, 12, 30), OwnerId = 2 });
    appData.Add(new AppointmentData
    { Id = 6, Subject = "Bug triage", StartTime = At(2, 12), EndTime = At(2, 13, 30), OwnerId = 2 });
    appData.Add(new AppointmentData
    { Id = 7, Subject = "Retrospective", StartTime = At(3, 14), EndTime = At(3, 15, 30), OwnerId = 1 });
    appData.Add(new AppointmentData
    { Id = 8, Subject = "Planning", StartTime = At(3, 14, 30), EndTime = At(3, 16), OwnerId = 1 });
    appData.Add(new AppointmentData
    { Id = 9, Subject = "Release sync", StartTime = At(3, 14), EndTime = At(3, 15), OwnerId = 2 });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public int OwnerId { get; set; }
}

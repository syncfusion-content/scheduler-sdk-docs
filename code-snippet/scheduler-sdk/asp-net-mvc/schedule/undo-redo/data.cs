public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    return View();
}

public List<AppointmentData> GetScheduleData()
{
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    {
        Id = 1,
        Subject = "Team sync",
        StartTime = new DateTime(2026, 6, 1, 10, 0, 0),
        EndTime = new DateTime(2026, 6, 1, 11, 0, 0),
        IsAllDay = false
    });
    appData.Add(new AppointmentData
    {
        Id = 2,
        Subject = "Design review",
        StartTime = new DateTime(2026, 6, 2, 14, 0, 0),
        EndTime = new DateTime(2026, 6, 2, 15, 30, 0),
        IsAllDay = false
    });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public bool IsAllDay { get; set; }
}

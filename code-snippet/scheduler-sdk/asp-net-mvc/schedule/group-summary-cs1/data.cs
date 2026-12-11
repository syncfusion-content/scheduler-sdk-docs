public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    List<BuildingData> buildings = new List<BuildingData>();
    buildings.Add(new BuildingData { text = "Building A", id = 1 });
    buildings.Add(new BuildingData { text = "Building B", id = 2 });
    ViewBag.Buildings = buildings;
    List<RoomData> rooms = new List<RoomData>();
    rooms.Add(new RoomData { text = "Room A1", id = 11, buildingId = 1 });
    rooms.Add(new RoomData { text = "Room A2", id = 12, buildingId = 1 });
    rooms.Add(new RoomData { text = "Room B1", id = 21, buildingId = 2 });
    ViewBag.Rooms = rooms;
    ViewBag.ResourceNames = new string[] { "Buildings", "Rooms" };
    ViewBag.SummaryResources = new string[] { "Buildings" };
    return View();
}

public class BuildingData
{
    public string text { get; set; }
    public int id { get; set; }
}

public class RoomData
{
    public string text { get; set; }
    public int id { get; set; }
    public int buildingId { get; set; }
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
    { Id = 1, Subject = "Planning", StartTime = At(1, 9), EndTime = At(1, 11), BuildingId = 1, RoomId = 11 });
    appData.Add(new AppointmentData
    { Id = 2, Subject = "Review", StartTime = At(2, 13), EndTime = At(2, 14, 30), BuildingId = 1, RoomId = 12 });
    appData.Add(new AppointmentData
    { Id = 3, Subject = "Workshop", StartTime = At(2, 10), EndTime = At(2, 12), BuildingId = 1, RoomId = 11 });
    appData.Add(new AppointmentData
    { Id = 4, Subject = "Training", StartTime = At(3, 10), EndTime = At(3, 12), BuildingId = 2, RoomId = 21 });
    appData.Add(new AppointmentData
    { Id = 5, Subject = "Client visit", StartTime = At(4, 14), EndTime = At(4, 15, 30), BuildingId = 2, RoomId = 21 });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public int BuildingId { get; set; }
    public int RoomId { get; set; }
}

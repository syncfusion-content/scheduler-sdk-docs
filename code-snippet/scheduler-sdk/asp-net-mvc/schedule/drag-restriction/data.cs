public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    ViewBag.Rooms = GetRoomData();
    ViewBag.Resources = new string[] { "Rooms" };
    return View();
}

public List<AppointmentData> GetScheduleData()
{
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    {
        Id = 1,
        Subject = "Planning",
        StartTime = new DateTime(2026, 6, 1, 10, 0, 0),
        EndTime = new DateTime(2026, 6, 1, 11, 30, 0),
        IsAllDay = false,
        RoomId = 1
    });
    appData.Add(new AppointmentData
    {
        Id = 2,
        Subject = "Workshop",
        StartTime = new DateTime(2026, 6, 2, 13, 0, 0),
        EndTime = new DateTime(2026, 6, 2, 15, 0, 0),
        IsAllDay = false,
        RoomId = 2
    });
    return appData;
}

public List<RoomResource> GetRoomData()
{
    List<RoomResource> roomData = new List<RoomResource>();
    roomData.Add(new RoomResource { RoomText = "Room 1", Id = 1, RoomColor = "#5978ee" });
    roomData.Add(new RoomResource { RoomText = "Room 2", Id = 2, RoomColor = "#00bdae" });
    return roomData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public bool IsAllDay { get; set; }
    public int RoomId { get; set; }
}

public class RoomResource
{
    public string RoomText { get; set; }
    public int Id { get; set; }
    public string RoomColor { get; set; }
}

// Beginner explanations. Each entry follows the lesson title in course.js.
const foundations={
"Pointers & object lifetime":{
 intro:"A variable stores a value. A pointer stores an address where an object lives. The object must still exist when you use that address.",
 terms:[["Address","A location in the program's virtual address space."],["Dereference","Use *p to access the object that p points to."],["Lifetime","The period during which an object exists and may be used."]],
 example:["Imagine int x = 7; int *p = &x. The & operator obtains x's address.","Reading *p gives 7. Writing *p = 9 changes x to 9.","If x is a local variable and its function returns, its lifetime ends. A pointer saved elsewhere cannot safely access it."],
 trap:"A non-null pointer can still be dangling. Ask who owns the object and when it is released."
},
"Bits, registers & masks":{
 intro:"Computers represent values using bits, each either 0 or 1. A register can pack several status fields into one number.",
 terms:[["Bit","One binary digit."],["Mask","A value used to select particular bits."],["Register","A hardware location with a documented meaning and access rules."]],
 example:["Take status 0b1010 and number bits from the right, starting at 0.","To test bit 1, AND with 0b0010. The result is 0b0010, which is nonzero.","For ordinary memory, OR with a mask to set a bit. For hardware registers, first check the device specification."],
 trap:"Writing back a hardware status word can clear other bits when the register uses write-one-to-clear semantics."
},
"Data structures & complexity":{
 intro:"A data structure organizes values. Complexity describes how the work grows as the number of values grows.",
 terms:[["Queue","A first-in, first-out collection."],["O(1)","Work stays bounded as input size grows."],["Ring buffer","A fixed array whose positions wrap around."]],
 example:["Use four slots with head and tail initially at 0. Reserve one slot to distinguish full from empty.","Insert three requests, advancing head each time. The next head would equal tail, so the ring is full.","Remove one request by advancing tail. A new request can now be inserted."],
 trap:"A bounded queue needs a defined full policy. A concurrent queue also needs synchronization."
},
"Build, link & debug symbols":{
 intro:"A build turns source files into a runnable binary. Compilation and linking solve different parts of that job.",
 terms:[["Object file","Compiled code and metadata, often with unresolved references."],["Linker","Combines objects and resolves symbol references."],["Debug symbols","Metadata that relates machine code to source and types."]],
 example:["Put a declaration of twice() in main.c and its definition in math.c.","Compile both files into main.o and math.o. Each compilation can succeed independently.","Link both objects. Leaving out math.o can produce an undefined-reference error."],
 trap:"A header declaration tells the compiler a function's interface. It does not provide its implementation."
},
"Algorithms for validation":{
 intro:"A validation algorithm generates or checks data so you can tell whether a device behaved correctly. Begin with a clear expected result.",
 terms:[["Oracle","An independent way to determine the expected result."],["Seed","A starting value that makes a pseudorandom run reproducible."],["Boundary case","An input near a limit, such as zero or the largest supported size."]],
 example:["Suppose a device doubles each input. Start with [0, 1, 5].","Compute the CPU reference [0, 2, 10], run the device and compare each element.","If element 2 differs, record the seed, index, input, expected and actual values."],
 trap:"A test that uses the same faulty implementation for both paths can miss a bug."
},
"C++ RAII & ownership":{
 intro:"C++ objects can manage resources such as memory and file handles. RAII ties resource cleanup to an object's lifetime.",
 terms:[["RAII","Resource acquisition is initialization, a pattern that binds cleanup to destruction."],["Owner","The object responsible for releasing a resource."],["unique_ptr","A smart pointer with exclusive ownership."]],
 example:["Create a unique_ptr owning a buffer inside a function.","Pass a reference to a helper that reads the buffer while the owner is alive.","When the owner leaves scope, its destructor releases the buffer. Moving the unique_ptr transfers ownership."],
 trap:"A borrowed raw pointer can outlive its owner. Moving ownership does not make every borrow safe."
},
"Processes, threads & syscalls":{
 intro:"The operating system runs programs and controls access to hardware. A process has an address space, and its threads execute instructions.",
 terms:[["Process","An execution environment with an address space and resources."],["Thread","An execution path with its own registers and stack."],["System call","A controlled request to the kernel, such as read()."]],
 example:["An RF application calls read() on a device file descriptor.","The kernel checks the request and may dispatch it to a driver.","The driver completes or waits for data. The kernel returns a byte count or error to the application."],
 trap:"Entering the kernel does not necessarily switch to a different thread."
},
"Scheduling & latency":{
 intro:"A CPU core can run a task at a time. The scheduler decides which runnable task gets CPU time.",
 terms:[["Runnable","Ready to run when a CPU is available."],["Blocked","Waiting for an event such as device completion."],["Latency","Elapsed time from a defined start to a defined finish."]],
 example:["A capture thread submits a request and blocks at time 0 ms.","The device completes at 4 ms. The thread becomes runnable but waits until 6 ms to run.","The observed wait is 6 ms, including 2 ms of scheduling delay after completion."],
 trap:"A wakeup makes a task eligible to run. It does not guarantee immediate execution."
},
"Virtual memory & page faults":{
 intro:"Programs use virtual addresses. The CPU and operating system map those addresses to physical memory in RAM, with permissions for each mapping.",
 terms:[["RAM","Physical memory holding data currently stored in memory."],["Page","A fixed-size unit of virtual memory mapping, commonly 4 KiB."],["Page table / TLB","Page tables hold mappings. The TLB caches recent address translations."],["Page fault","An exception raised when an access needs OS handling or violates permissions."]],
 example:["With 4 KiB pages, the low 12 bits are the offset. Address 0x12345 has page number 0x12 and offset 0x345.","Suppose the page table maps page 0x12 to physical frame 0xAB. The physical address becomes 0xAB345.","If the page is not yet mapped, the OS may allocate it on first use. An invalid access may instead signal the process."],
 trap:"A TLB miss can be resolved by a page-table walk. A page fault does not always require disk I/O."
},
"Files, I/O & device interfaces":{
 intro:"An application can use a file descriptor to ask the kernel to perform I/O. A device file can connect those operations to a driver.",
 terms:[["File descriptor","A small integer identifying an open resource in a process."],["Blocking I/O","A call may wait until progress is possible."],["ioctl","A device-specific control operation using a defined command and argument."]],
 example:["Open a device file and receive descriptor 3.","Call read(3, buffer, 16). The driver may wait for a sample or return available bytes.","Check the returned count and errors, then close the descriptor when finished."],
 trap:"A successful read can return fewer bytes than requested. Nonblocking behavior depends on the interface."
},
"PC architecture & topology":{
 intro:"A PC connects CPU cores, memory and devices through a collection of interconnects. The route data takes affects latency and bandwidth.",
 terms:[["CPU","Runs general-purpose instructions."],["Memory controller","Manages access to system DRAM."],["PCIe root complex","Connects the host hierarchy to PCIe devices."]],
 example:["A CPU reads a buffer in host RAM through its memory subsystem.","A discrete GPU may transfer that buffer over PCIe using a DMA engine.","On a multi-socket system, a buffer on a remote NUMA node may add traffic and delay."],
 trap:"Draw the path and identify the bottleneck before attributing all delay to the GPU."
},
"CPU caches & locality":{
 intro:"A CPU cache stores copies of recently used memory in small lines. Nearby or repeated accesses can reuse those lines.",
 terms:[["Cache line","The unit commonly moved between cache levels, often 64 bytes."],["Temporal locality","Reusing the same data soon."],["Spatial locality","Accessing nearby data soon."]],
 example:["Assume a 64-byte cache line and 4-byte integers. One line holds 16 integers.","A sequential scan can reuse the line for the next 15 values after the first load.","Two cores writing separate counters on the same line can still exchange ownership repeatedly."],
 trap:"False sharing can occur even when threads never write the same variable."
},
"PCIe, BARs & MMIO":{
 intro:"PCIe connects devices to the host. A device can expose control registers through an address range that the driver maps with appropriate APIs.",
 terms:[["BAR","A PCI configuration register describing a device address resource."],["MMIO","Memory-mapped I/O accesses device registers through a mapped address range."],["Doorbell","A register or mechanism used to notify a device of new work."]],
 example:["The driver discovers a device's memory resource and maps it using platform APIs.","It reads a documented status register using the required accessor and width.","After preparing a descriptor with the required ordering, it rings a doorbell and waits with a timeout."],
 trap:"MMIO is not ordinary RAM. Registers may have side effects and writes may be posted."
},
"DMA & IOMMU":{
 intro:"DMA lets a device transfer data to or from memory without the CPU copying each byte. The driver must establish a valid device mapping and manage ownership.",
 terms:[["DMA address","An address the device can use for a mapped buffer."],["IOMMU","A unit that translates and restricts device memory accesses where configured."],["Mapping","The API operation that prepares a buffer for device access."]],
 example:["Allocate a suitable buffer and map it for the correct transfer direction. Check mapping errors.","Give the device the returned DMA address and follow required synchronization rules.","After completion and after the device has stopped accessing the buffer, unmap and release it."],
 trap:"A CPU virtual address cannot simply be handed to a device as a DMA address."
},
"GPU execution & memory":{
 intro:"A GPU executes many threads organized into groups. In CUDA, a kernel launch creates a grid of thread blocks that run on streaming multiprocessors.",
 terms:[["Thread block","A group of threads that can cooperate using shared memory."],["Warp","A group of 32 CUDA threads scheduled together on NVIDIA GPUs."],["Device memory","Memory accessible to GPU work, with its own access costs."]],
 example:["To process 257 elements with 256 threads per block, launch two blocks.","Each thread computes i = blockIdx.x * blockDim.x + threadIdx.x. Only process when i < 257.","Synchronize at the intended boundary and compare output against a CPU reference."],
 trap:"A kernel launch is often asynchronous. Timing only the launch does not measure completed execution."
},
"Race conditions & atomics":{
 intro:"A race occurs when the outcome depends on how operations interleave. Shared data needs a synchronization rule.",
 terms:[["Shared state","Data accessed by multiple threads."],["Atomic operation","An indivisible operation on an atomic object under the language model."],["Data race","Conflicting unsynchronized accesses, at least one a write, under the applicable memory model."]],
 example:["Imagine two workers each increment a counter initially equal to 5.","Both might read 5 and compute 6 before either writes, losing an update in this illustrative interleaving.","Use an atomic fetch-add for an independent counter. In C++, an actual unsynchronized non-atomic data race is undefined behavior."],
 trap:"An atomic counter does not automatically protect a related queue or multi-field invariant."
},
"Condition variables & queues":{
 intro:"A worker can sleep until a queue has work. A condition variable helps coordinate waiting with changes to shared state.",
 terms:[["Mutex","A lock that protects a critical section."],["Predicate","The condition being tested, such as queue is not empty."],["Notification","A signal that waiting threads should recheck the predicate."]],
 example:["The worker locks the mutex and checks whether the queue is empty.","If empty, it waits, atomically releasing the mutex while waiting.","The producer locks the mutex, adds work and notifies. The worker reacquires the mutex and rechecks the predicate before taking work."],
 trap:"Wakeups can be spurious or another worker may take the item. Always recheck the predicate."
},
"Locks, deadlocks & context":{
 intro:"Locks coordinate access to shared resources. A deadlock can occur when tasks each wait for a resource held by another.",
 terms:[["Critical section","Code that accesses state under a synchronization rule."],["Deadlock","A cycle of waiting that prevents progress."],["Context","The execution environment that determines whether sleeping is allowed."]],
 example:["Task A holds lock 1 and waits for lock 2. Task B holds lock 2 and waits for lock 1.","Neither can proceed because each needs the other's lock.","Define a consistent order for acquiring both locks and keep critical sections bounded."],
 trap:"Kernel lock choices depend on context. Sleeping while holding a spinlock is generally invalid."
},
"Memory ordering & publication":{
 intro:"Threads can observe memory operations in ways that require explicit ordering. Publishing data means making it safe for another thread to read.",
 terms:[["Release","An operation that can publish earlier writes to a matching acquire."],["Acquire","An operation that can observe a release and establish synchronization."],["Happens-before","An ordering relation used to reason about safe access."]],
 example:["A producer writes a payload, then stores true to an atomic ready flag with release ordering.","A consumer loads ready with acquire ordering and observes that release.","The earlier payload writes are visible through the synchronization relation, assuming valid lifetime and no conflicting accesses."],
 trap:"Relaxed atomics do not publish unrelated plain data. Device ordering needs the relevant DMA or MMIO APIs."
},
"Interrupts & deferred work":{
 intro:"A device can notify the CPU through an interrupt. The handler performs urgent work and may schedule the rest for a context that can sleep.",
 terms:[["Interrupt","A notification that invokes an interrupt handler."],["Hard IRQ","A context with restrictions on blocking and sleeping."],["Deferred work","Work scheduled for later execution, such as a workqueue job."]],
 example:["An RF device signals that a capture completed.","The handler checks and acknowledges the documented interrupt source and records minimal state.","A worker processes the completion and wakes the waiting application, with synchronization around shared state."],
 trap:"Do not sleep in a hard interrupt handler. Teardown must also drain handlers and deferred work."
},
"Driver lifecycle & ioctl design":{
 intro:"A driver manages a device from discovery to removal. Its user interface must define how requests are validated and completed.",
 terms:[["Probe","The driver initialization path when a device matches."],["ioctl ABI","The command and data layout shared with user space."],["Teardown","The ordered process of stopping work and releasing resources."]],
 example:["At probe, acquire resources and initialize device state, handling partial failures.","For a control request, validate command, sizes, permissions and user-memory access.","At removal, prevent new work, quiesce the device and drain outstanding users before releasing resources."],
 trap:"An open file or pending request may outlive device removal. Define reference and error handling."
},
"Kernel allocation & sleep context":{
 intro:"Kernel code allocates memory under different execution constraints. Some allocation paths may sleep while reclaiming memory.",
 terms:[["GFP_KERNEL","A common allocation flag for contexts where sleeping is allowed."],["GFP_ATOMIC","A flag used when sleeping is not allowed, with limited reserves and possible failure."],["Reclaim","The kernel's effort to recover memory for reuse."]],
 example:["A normal driver worker needs a small request structure and can sleep.","It may use an appropriate sleepable allocation and check for failure.","A hard IRQ cannot use a sleepable allocation. Prefer preallocation or a suitable non-sleeping design."],
 trap:"Allocation flags do not guarantee success. Check context and failure paths."
},
"Design a stress workload":{
 intro:"A stress workload repeatedly exercises a system under controlled pressure. A useful test defines what correctness means and when to stop.",
 terms:[["Workload","The sequence of operations and inputs sent to the system."],["Oracle","An independent expected-result check."],["Timeout","A bound after which the test records failure or an inconclusive result and recovers."]],
 example:["Choose a buffer size, data pattern, duration and number of workers.","Run bounded transfers and verify each result against an independent reference.","On mismatch, capture the seed and configuration, stop safely and report the first failure."],
 trap:"High utilization alone does not demonstrate correctness or complete coverage."
},
"Memory validation patterns":{
 intro:"Memory tests write known values and read them back. Different patterns can expose different classes of errors.",
 terms:[["All zeros / ones","Patterns that set every tested bit to the same value."],["Alternating pattern","Values such as 0xAA and 0x55 alternate adjacent bits."],["Address pattern","A value derived from the location helps detect addressing mistakes."]],
 example:["Write 0xAA to each byte in a test buffer, then read and compare.","Repeat with 0x55 and an address-derived pattern using a documented access method.","Record the first failing offset and expected and actual values. Repeat under controlled conditions."],
 trap:"Caching and memory layout affect what hardware a test exercises. Use supported device test interfaces."
},
"Compute stress & numerical checks":{
 intro:"Compute tests compare calculations with a trusted reference. Floating-point rounding can make exact equality unsuitable.",
 terms:[["Reference","An independently computed expected result."],["Absolute tolerance","An allowed fixed difference."],["Relative tolerance","An allowed difference scaled to the magnitude of the reference."]],
 example:["Suppose the reference is 100.0 and the device returns 100.01.","With absolute tolerance 0.001 and relative tolerance 0.0002, a rule using their maximum allows 0.02.","The difference 0.01 passes that rule. Define separate handling for NaN, infinity and values near zero."],
 trap:"Choose tolerances from the algorithm and precision requirements. A loose threshold can hide defects."
},
"Manufacturing diagnostics":{
 intro:"A manufacturing diagnostic checks whether a device meets defined conditions during production. Results need to be repeatable and traceable.",
 terms:[["Capability","A feature the device reports as supported."],["Baseline","A known reference configuration or result."],["Traceability","The ability to connect a result to a device, version and test run."]],
 example:["Read the device revision and supported features before selecting a test.","Run a bounded check with a versioned interface and record measured results.","Report pass, fail, unsupported or timeout with device identity and software versions."],
 trap:"An unsupported feature is not a passing test. Preserve enough evidence to reproduce failures."
},
"Debugging a large codebase":{
 intro:"Debugging means narrowing the gap between expected and observed behavior. Start with a reproducible symptom and collect evidence at each boundary.",
 terms:[["Reproducer","A small sequence that triggers the issue."],["Hypothesis","A testable explanation for the symptom."],["Regression","A change that introduces a previously absent problem."]],
 example:["A capture occasionally times out. Record versions, input and timestamps.","Compare application submission, driver acceptance and device completion logs.","If submission succeeds but completion is absent, test a specific device or interrupt hypothesis with a controlled experiment."],
 trap:"A log line is evidence of an event, not proof of its root cause."
},
"Profiling & performance":{
 intro:"Profiling measures where time or resources go. Define a workload and metric before changing code.",
 terms:[["Throughput","Work completed per unit time."],["Tail latency","A high percentile of request latency, such as p99."],["Bottleneck","The resource or stage limiting the observed workload."]],
 example:["A test completes 1000 requests in 2 seconds, or 500 requests per second.","Measure submission, device execution and completion separately across repeated runs.","If the CPU submission stage is saturated, test batching and compare throughput and tail latency."],
 trap:"Averages can hide slow requests. Control warm-up, input and system load when comparing runs."
},
"Validation infrastructure & teamwork":{
 intro:"Validation infrastructure makes tests repeatable across machines and versions. Good reports help hardware, driver and software teams investigate together.",
 terms:[["Test matrix","A list of configurations and cases to cover."],["Artifact","A saved output such as a log, trace or configuration."],["Reproducibility","The ability to repeat a result with recorded conditions."]],
 example:["Define a matrix of device revisions, driver versions and input sizes.","Run each case with a seed and save status, logs and timing under a run identifier.","Share a failing case with expected behavior, actual behavior, impact and the next experiment."],
 trap:"Separate test failures from infrastructure failures so the responsible team can act."
},
"Mock interview: GPU validation":{
 intro:"A system software interview may ask you to explain a design, its failure modes and how you would verify it. Practice building an answer from assumptions.",
 terms:[["Requirement","The behavior the proposed system must provide."],["Failure mode","A way the system can behave incorrectly."],["Trade-off","A benefit gained at the cost of another property."]],
 example:["Prompt yourself to design a test for a GPU vector operation. Clarify input sizes and precision.","Describe input generation, device execution, synchronization and CPU reference comparison.","Add boundary sizes, timeouts, reproducible seeds and a failure report. Explain the trade-off between coverage and runtime."],
 trap:"State assumptions and ask clarifying questions. Avoid claiming that a synthetic practice prompt is an actual NVIDIA question."
}
};

// Begin with a short computer-systems primer before the existing modules.
const primerSpecs=[
 ["How a computer runs a program","pipeline","Source|Instructions;Storage|Program file;RAM|Loaded pages;CPU|Executes","c",
  ["Program file","Compiled instructions are stored in a binary file."],
  ["Memory","The operating system maps program code and data into a process address space."],
  ["Execution","The CPU fetches and executes instructions, using registers for immediate values."],
  ["I/O","The program requests operating-system services when it needs files or devices."],
  ["Does the CPU execute a source file directly?","Usually a C/C++ compiler produces machine code first. The CPU executes machine instructions."],
  ["What is a CPU register?","A small storage location in the CPU used for values or execution state."],
  "Trace a program that reads a sample, adds one and prints the result."],
 ["Bits, bytes & hexadecimal","pipeline","Bit|0 or 1;Byte|8 bits;Hex|4 bits per digit;Value|Decode","c",
  ["Bit","A bit has two possible values, 0 and 1."],
  ["Byte","A byte contains eight bits and can represent 256 distinct patterns."],
  ["Hexadecimal","Hex uses digits 0–9 and A–F. One hex digit represents four bits."],
  ["Units","One KiB is 1024 bytes. Keep units explicit when calculating sizes."],
  ["What is 0x10 in decimal?","16. The left hex digit represents one group of 16."],
  ["How many bytes are in 4 KiB?","4096 bytes, because 4 × 1024 = 4096."],
  "Convert 0x2A to binary and decimal. Check that it is 00101010 and 42."],
 ["RAM, storage & addresses","memory","Storage|Persistent;RAM|Active data;Address|Location;CPU|Reads data","mm",
  ["Storage","An SSD or disk retains files when power is off."],
  ["RAM","System RAM holds currently used data and code. Its contents are usually lost when power is off."],
  ["Address","An address identifies a location in an address space. Programs usually use virtual addresses."],
  ["Transfer","The OS and hardware arrange mappings so the CPU can access permitted data."],
  ["Is RAM the same as an SSD?","No. RAM is working memory; an SSD provides persistent storage. The OS can move or load data between them."],
  ["Is an address the data itself?","No. An address identifies a location. Reading that location obtains data."],
  "Draw where an RF capture file lives before and after an application reads it."],
 ["Operating systems & privilege","pipeline","Application|User mode;Syscall|Entry;Kernel|Checks request;Device|Driver path","os",
  ["User mode","Applications run with restricted privileges."],
  ["Kernel","The OS kernel manages memory, scheduling and device access."],
  ["System call","A system call requests a controlled service from the kernel."],
  ["Driver","A driver implements device-specific operations within the OS interface."],
  ["Why can't an ordinary application freely access hardware registers?","The OS and hardware enforce privilege and mapping rules. Access must use an authorized interface."],
  ["Does a system call always change threads?","No. The same thread can enter the kernel and return to user mode."],
  "Draw the path from an RF application request to a driver and back."]
];
const primerLessons=primerSpecs.map(([title,kind,nodes,source,...rest])=>{
 const details=rest.slice(0,4),questions=rest.slice(4,6),lab=rest[6];
 const l=L(title,details[0][1],kind,nodes,
  details.map(([h,p])=>[h,p,"Explain this step in your own words before advancing."]),
  details, "/* Conceptual walkthrough. Use the diagram and practice task to trace the system. */",
  questions,lab,source);
 return l;
});
modules.unshift({title:"Start here · computer basics",lessons:primerLessons});
rfBridges.unshift("Use an RF application as a familiar example. Draw the path from the application through the OS to the device.");
const primerFoundations=[
 ["A program is a file containing instructions and data. When you run it, the OS creates an execution environment and the CPU executes instructions.","Program|A stored set of instructions.","CPU|The processor that executes machine instructions.","Register|Small CPU storage for immediate values and state."],
 ["Binary uses two digits. A byte has eight bits, and hexadecimal gives a compact way to write groups of four bits.","Bit|A single 0 or 1.","Byte|Eight bits.","Hexadecimal|Base 16, using 0–9 and A–F."],
 ["RAM holds working data. Persistent storage keeps files across power cycles. An address identifies a location in an address space.","RAM|Working physical memory.","Storage|Persistent files on a device such as an SSD.","Address|A location identifier, often virtual in an application."],
 ["The operating system manages shared hardware and resources. Applications request privileged operations through controlled interfaces.","User mode|Restricted execution mode for applications.","Kernel|Privileged core of the OS.","Driver|Code that manages a device through OS interfaces."]
];
const primerExamples=[
 ["Write a small C program and compile it into a binary.","Start the binary. The OS maps its code and data and schedules a thread.","The CPU executes instructions and requests kernel services for I/O."],
 ["Split 0x2A into 2 and A. A represents decimal 10.","Calculate 2 × 16 + 10 = 42.","Expand each digit to four bits to get 0010 1010."],
 ["An RF capture file exists on persistent storage.","The application requests a read. The OS may use cached data or fetch it from storage.","The application reads the returned bytes through its virtual address space."],
 ["An application calls read on an open device descriptor.","The kernel checks the request and dispatches to the driver if appropriate.","The driver returns data or waits for completion. The kernel returns a result to the application."]
];
primerLessons.forEach((l,i)=>{
 const [intro,...terms]=primerFoundations[i];
 foundations[l.title]={intro,terms:terms.map(t=>t.split("|")),example:primerExamples[i],trap:[
 "A source file and an executing process are different things.",
 "0x10 means sixteen in decimal. The prefix 0x indicates hexadecimal.",
 "Virtual addresses do not directly identify physical RAM locations.",
 "Kernel entry does not necessarily cause a scheduler context switch."
 ][i]};
 worked[l.title]=primerExamples[i];
});
